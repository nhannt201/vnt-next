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
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      title="Xác nhận xóa vé máy bay"
    >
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
        </div>{' '}
        {/* Flight Ticket Info - Simplified */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center mb-3">
              <Plane className="h-5 w-5 text-blue-600" />
            </div>
            <p className="text-sm font-medium text-gray-900">
              Vé máy bay: {flightTicket.departureAirport?.code || 'N/A'} →{' '}
              {flightTicket.arrivalAirport?.code || 'N/A'}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Hãng bay: {flightTicket.airline?.name || 'N/A'}
            </p>
            {flightTicket.price && (
              <p className="text-sm font-semibold text-green-600 mt-2">
                {new Intl.NumberFormat('vi-VN', {
                  style: 'currency',
                  currency: flightTicket.currency || 'VND',
                  minimumFractionDigits: 0,
                }).format(flightTicket.price)}
              </p>
            )}
          </div>
        </div>{' '}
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
