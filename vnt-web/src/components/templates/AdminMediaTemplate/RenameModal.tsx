import React, { useState, useEffect } from 'react';
import Modal from '@/components/atoms/Modal';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';

interface RenameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (newName: string) => void;
  currentName: string;
  title?: string;
}

const RenameModal: React.FC<RenameModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  currentName,
  title = 'Đổi tên file',
}) => {
  const [newName, setNewName] = useState(currentName);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setNewName(currentName);
    }
  }, [isOpen, currentName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim() && newName.trim() !== currentName) {
      setIsLoading(true);
      try {
        await onConfirm(newName.trim());
        onClose();
      } catch (error) {
        console.error('Error renaming file:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="md">
      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          <Input
            label="Tên file mới:"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Nhập tên file mới..."
            autoFocus
          />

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
              type="submit"
              disabled={
                !newName.trim() || newName.trim() === currentName || isLoading
              }
              loading={isLoading}
            >
              Đổi tên
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default RenameModal;
