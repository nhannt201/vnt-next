'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Edit, Trash2, Plane } from 'lucide-react';
import Button from '@/components/atoms/Button';
import { FlightTicketTableData } from '@/types/flightTicketTemplate';
import {
  getFlightTypeLabel,
  getSeatClassLabel,
} from '@/constants/flightFilters';

interface FlightTicketsTableProps {
  data: FlightTicketTableData[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  isLoading?: boolean;
  onEdit: (flightTicket: FlightTicketTableData) => void;
  onDelete: (flightTicket: FlightTicketTableData) => void;
  onPageChange: (page: number) => void;
}

const FlightTicketsTable: React.FC<FlightTicketsTableProps> = ({
  data,
  totalCount,
  currentPage,
  totalPages,
  isLoading,
  onEdit,
  onDelete,
  onPageChange,
}) => {
  const [sortField, setSortField] =
    useState<keyof FlightTicketTableData>('updatedAt');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const handleSort = (field: keyof FlightTicketTableData) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };
  const sortedData = [...data].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];

    // Handle undefined values
    if (aValue == null && bValue == null) return 0;
    if (aValue == null) return sortDirection === 'asc' ? -1 : 1;
    if (bValue == null) return sortDirection === 'asc' ? 1 : -1;

    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(dateString));
  };

  const renderPagination = () => {
    const pages = [];
    const showPages = 5;
    const startPage = Math.max(1, currentPage - Math.floor(showPages / 2));
    const endPage = Math.min(totalPages, startPage + showPages - 1);

    // Previous button
    pages.push(
      <Button
        key="prev"
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1 || isLoading}
      >
        Trước
      </Button>
    );

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <Button
          key={i}
          variant={currentPage === i ? 'primary' : 'outline'}
          size="sm"
          onClick={() => onPageChange(i)}
          disabled={isLoading}
        >
          {i}
        </Button>
      );
    }

    // Next button
    pages.push(
      <Button
        key="next"
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages || isLoading}
      >
        Sau
      </Button>
    );

    return pages;
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* Table Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">
            Danh sách vé máy bay ({totalCount})
          </h3>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {' '}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hình ảnh
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('route')}
              >
                Tuyến đường
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('airlineName')}
              >
                Hãng bay
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('departureDate')}
              >
                Ngày đi
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('price')}
              >
                Giá
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('flightType')}
              >
                Loại vé
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('seatClass')}
              >
                Hạng ghế
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('isActive')}
              >
                Trạng thái
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('updatedAt')}
              >
                Cập nhật
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {isLoading ? (
              // Loading skeleton
              [...Array(5)].map((_, index) => (
                <tr key={index}>
                  {' '}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="h-12 w-12 bg-gray-200 rounded animate-pulse"></div>
                  </td>
                  {[...Array(7)].map((_, colIndex) => (
                    <td key={colIndex} className="px-6 py-4 whitespace-nowrap">
                      <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                    </td>
                  ))}
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex justify-end space-x-2">
                      <div className="h-8 w-8 bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-8 w-8 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                  </td>
                </tr>
              ))
            ) : sortedData.length === 0 ? (
              <tr>
                <td
                  colSpan={9}
                  className="px-6 py-12 text-center text-gray-500"
                >
                  <div className="flex flex-col items-center space-y-2">
                    <Plane className="h-12 w-12 text-gray-300" />
                    <p>Không có vé máy bay nào</p>
                  </div>
                </td>
              </tr>
            ) : (
              sortedData.map((flightTicket) => (
                <tr key={flightTicket.id} className="hover:bg-gray-50">
                  {' '}
                  {/* Thumbnail */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="h-12 w-12 relative rounded-lg overflow-hidden bg-gray-100">
                      {flightTicket.thumbnail ? (
                        <Image
                          src={flightTicket.thumbnail}
                          alt={`Flight ${flightTicket.route}`}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center">
                          <Plane className="h-6 w-6 text-gray-400" />
                        </div>
                      )}
                    </div>
                  </td>
                  {/* Route */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <div className="text-sm text-gray-900 font-mono font-semibold">
                        {flightTicket.route}
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">
                      {flightTicket.departureProvinceName} →{' '}
                      {flightTicket.arrivalProvinceName}
                    </div>
                  </td>
                  {/* Airline */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {flightTicket.airlineName}
                    </div>
                  </td>
                  {/* Departure Date */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {flightTicket.departureDate}
                    </div>
                    {flightTicket.returnDate && (
                      <div className="text-xs text-gray-500">
                        Về: {flightTicket.returnDate}
                      </div>
                    )}
                  </td>
                  {/* Price */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-green-600">
                      {formatPrice(flightTicket.price, flightTicket.currency)}
                    </div>
                  </td>
                  {/* Flight Type */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {getFlightTypeLabel(flightTicket.flightType)}
                    </span>
                  </td>
                  {/* Seat Class */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      {getSeatClassLabel(flightTicket.seatClass)}
                    </span>
                  </td>
                  {/* Status */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        flightTicket.isActive
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {flightTicket.isActive ? 'Hoạt động' : 'Không hoạt động'}
                    </span>
                  </td>
                  {/* Updated At */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(flightTicket.updatedAt)}
                  </td>
                  {/* Actions */}
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(flightTicket)}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDelete(flightTicket)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-6 py-3 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Hiển thị{' '}
              <span className="font-medium">
                {(currentPage - 1) * Math.ceil(totalCount / totalPages) + 1}
              </span>{' '}
              đến{' '}
              <span className="font-medium">
                {Math.min(
                  currentPage * Math.ceil(totalCount / totalPages),
                  totalCount
                )}
              </span>{' '}
              trong <span className="font-medium">{totalCount}</span> kết quả
            </div>
            <div className="flex space-x-1">{renderPagination()}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FlightTicketsTable;
