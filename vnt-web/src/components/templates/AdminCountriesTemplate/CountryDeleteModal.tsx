import Modal from '@/components/atoms/Modal';
import Button from '@/components/atoms/Button';
import { Country } from '@/types/countryTemplate';

interface CountryDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  country: Country | null;
  isLoading: boolean;
}

const CountryDeleteModal: React.FC<CountryDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  country,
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
          Bạn có chắc chắn muốn xóa quốc gia{' '}
          <span className="font-semibold">{country?.name}</span> không?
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

export default CountryDeleteModal;
