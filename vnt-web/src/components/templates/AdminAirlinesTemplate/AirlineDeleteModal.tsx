import Modal from '@/components/atoms/Modal';
import Button from '@/components/atoms/Button';
import { Airline } from '@/types/airlineTemplate';

interface AirlineDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  airline: Airline | null;
  isLoading: boolean;
}

const AirlineDeleteModal: React.FC<AirlineDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  airline,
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
          Bạn có chắc chắn muốn xóa hãng bay{' '}
          <span className="font-semibold">{airline?.name}</span> (
          {airline?.shortName}) thuộc{' '}
          <span className="font-semibold">{airline?.country.name}</span> không?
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

export default AirlineDeleteModal;
