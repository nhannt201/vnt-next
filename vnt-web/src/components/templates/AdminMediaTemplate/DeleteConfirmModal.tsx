import React, { useState } from 'react';
import Modal from '@/components/atoms/Modal';
import Button from '@/components/atoms/Button';
import { AlertTriangle } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  fileName: string;
  title?: string;
}

const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  fileName,
  title = 'Xác nhận xóa file',
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      await onConfirm();
      onClose();
    } catch (error) {
      console.error('Error deleting file:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="md">
      <div className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-700 mb-2">
              Bạn có chắc chắn muốn xóa file này?
            </p>
            <p className="text-sm font-medium text-gray-900 bg-gray-50 px-3 py-2 rounded border">
              {fileName}
            </p>
            <p className="text-sm text-red-600 mt-2">
              Hành động này không thể hoàn tác.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button
            type="button"
            onClick={onClose}
            variant="outline"
            disabled={isLoading}
          >
            Hủy
          </Button>
          <Button
            type="button"
            onClick={handleConfirm}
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

export default DeleteConfirmModal;
