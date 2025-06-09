import React from 'react';
import { AlertTriangle } from 'lucide-react';
import Modal from '@/components/atoms/Modal';
import Button from '@/components/atoms/Button';

interface BulkDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  selectedCount: number;
}

const BulkDeleteModal: React.FC<BulkDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  selectedCount,
}) => {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Xác nhận xóa" size="md">
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900">
              Xóa {selectedCount} file được chọn?
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Bạn có chắc chắn muốn xóa {selectedCount} file đã chọn không? Hành
              động này không thể hoàn tác.
            </p>
          </div>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-md p-3">
          <div className="flex">
            <div className="flex-shrink-0">
              <AlertTriangle className="w-4 h-4 text-red-400" />
            </div>
            <div className="ml-2">
              <p className="text-sm text-red-800">
                <strong>Cảnh báo:</strong> Tất cả file được chọn sẽ bị xóa vĩnh
                viễn và không thể khôi phục. Điều này có thể ảnh hưởng đến các
                nội dung đang sử dụng những file này.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button variant="outline" onClick={onClose}>
            Hủy
          </Button>
          <Button variant="danger" onClick={handleConfirm}>
            Xóa {selectedCount} file
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default BulkDeleteModal;
