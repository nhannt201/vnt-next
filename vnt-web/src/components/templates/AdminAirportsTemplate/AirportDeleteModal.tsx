import Modal from '@/components/atoms/Modal';
import Button from '@/components/atoms/Button';
import { Airport } from '@/types/airportTemplate';

interface AirportDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  airport: Airport | null;
  isLoading: boolean;
}

const AirportDeleteModal: React.FC<AirportDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  airport,
  isLoading,
}) => {
  const handleConfirm = async () => {
    try {
      await onConfirm();
      onClose();
    } catch (error) {
      console.error('Delete confirmation error:', error);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Xác nhận xóa">
      <div className="space-y-4">
        <p className="text-gray-600">
          Bạn có chắc chắn muốn xóa sân bay{' '}
          <span className="font-semibold">{airport?.name}</span> (
          {airport?.code}) thuộc{' '}
          <span className="font-semibold">{airport?.province.name}</span>,{' '}
          <span className="font-semibold">{airport?.country.name}</span> không?
        </p>

        <p className="text-sm text-red-600">
          Hành động này không thể hoàn tác.
        </p>

        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" onClick={onClose} variant="outline">
            Hủy
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={isLoading}
            variant="danger"
            loading={isLoading}
          >
            Xóa
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default AirportDeleteModal;
