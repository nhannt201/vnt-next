import Modal from '@/components/atoms/Modal';
import Button from '@/components/atoms/Button';
import { Province } from '@/types/provinceTemplate';

interface ProvinceDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  province: Province | null;
  isLoading: boolean;
}

const ProvinceDeleteModal: React.FC<ProvinceDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  province,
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
          Bạn có chắc chắn muốn xóa tỉnh/thành phố{' '}
          <span className="font-semibold">{province?.name}</span> thuộc quốc gia{' '}
          <span className="font-semibold">{province?.country.name}</span> không?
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

export default ProvinceDeleteModal;
