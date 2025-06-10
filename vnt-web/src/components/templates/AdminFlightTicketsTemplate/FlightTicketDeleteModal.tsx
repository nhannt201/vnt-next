'use client';

import Modal from '@/components/atoms/Modal';
import Button from '@/components/atoms/Button';
import { FlightTicket } from '@/types/flightTicketTemplate';
import { AlertTriangle, Plane } from 'lucide-react';

interface FlightTicketDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  flightTicket: FlightTicket | null;
  isLoading?: boolean;
}

const FlightTicketDeleteModal: React.FC<FlightTicketDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  flightTicket,
  isLoading,
}) => {
  if (!flightTicket) return null;
  const handleConfirm = async () => {
    try {
      await onConfirm();
    } catch (error) {
      console.error('Error deleting flight ticket:', error);
      // Error handling is done in parent component
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <div className="space-y-6">
        {/* Icon */}
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
          <AlertTriangle className="h-6 w-6 text-red-600" />
        </div>

        {/* Content */}
        <div className="text-center">
          <h3 className="text-lg font-medium text-gray-900">Xóa vé máy bay</h3>
          <div className="mt-2">
            <p className="text-sm text-gray-500">
              Bạn có chắc chắn muốn xóa vé máy bay này? Hành động này không thể
              hoàn tác.
            </p>
          </div>
        </div>

        {/* Flight Ticket Info */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Plane className="h-5 w-5 text-blue-600" />
              </div>
            </div>{' '}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                Vé máy bay {flightTicket.departureAirport.code} →{' '}
                {flightTicket.arrivalAirport.code}
              </p>
              <div className="mt-1 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <span className="font-mono font-semibold">
                    {flightTicket.departureAirport.code} →{' '}
                    {flightTicket.arrivalAirport.code}
                  </span>
                </div>
                <div className="mt-1">
                  <span className="text-xs">
                    {flightTicket.departureAirport.provinceName} →{' '}
                    {flightTicket.arrivalAirport.provinceName}
                  </span>
                </div>
                <div className="mt-1">
                  <span className="text-xs">
                    Hãng bay: {flightTicket.airline.name}
                  </span>
                </div>
                {flightTicket.departureDate && (
                  <div className="mt-1">
                    <span className="text-xs">
                      Ngày đi: {flightTicket.departureDate}
                    </span>
                  </div>
                )}
                <div className="mt-1">
                  <span className="text-xs font-semibold text-green-600">
                    {new Intl.NumberFormat('vi-VN', {
                      style: 'currency',
                      currency: flightTicket.currency,
                      minimumFractionDigits: 0,
                    }).format(flightTicket.price)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Warning */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-5 w-5 text-red-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Cảnh báo</h3>
              <div className="mt-2 text-sm text-red-700">
                <ul className="list-disc list-inside space-y-1">
                  <li>Vé máy bay sẽ bị xóa vĩnh viễn khỏi hệ thống</li>
                  <li>Tất cả thông tin liên quan sẽ bị mất</li>
                  <li>Hành động này không thể hoàn tác</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-3">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
          >
            Hủy
          </Button>
          <Button
            type="button"
            variant="danger"
            onClick={handleConfirm}
            disabled={isLoading}
          >
            {isLoading ? 'Đang xóa...' : 'Xác nhận xóa'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default FlightTicketDeleteModal;
