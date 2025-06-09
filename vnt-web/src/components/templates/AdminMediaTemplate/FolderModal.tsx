import React, { useState, useEffect } from 'react';
import Modal from '@/components/atoms/Modal';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import { VirtualFolder } from '@/types/folder';

interface CreateFolderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (name: string) => Promise<void>;
  parentFolder?: VirtualFolder | null;
}

interface RenameFolderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (name: string) => Promise<void>;
  folder: VirtualFolder | null;
}

interface DeleteFolderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  folder: VirtualFolder | null;
}

interface MoveFolderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (targetFolderId: string | null) => Promise<void>;
  folder: VirtualFolder | null;
  allFolders: VirtualFolder[];
}

export const CreateFolderModal: React.FC<CreateFolderModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  parentFolder,
}) => {
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setName('');
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsLoading(true);
    try {
      await onConfirm(name.trim());
      onClose();
    } catch (error) {
      console.error('Failed to create folder:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        parentFolder
          ? `Tạo thư mục con trong "${parentFolder.name}"`
          : 'Tạo thư mục mới'
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="folder-name"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Tên thư mục
          </label>
          <Input
            id="folder-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nhập tên thư mục..."
            autoFocus
            required
          />
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
          >
            Hủy
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={!name.trim() || isLoading}
          >
            {isLoading ? 'Đang tạo...' : 'Tạo thư mục'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export const RenameFolderModal: React.FC<RenameFolderModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  folder,
}) => {
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen && folder) {
      setName(folder.name);
    }
  }, [isOpen, folder]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !folder) return;

    setIsLoading(true);
    try {
      await onConfirm(name.trim());
      onClose();
    } catch (error) {
      console.error('Failed to rename folder:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Đổi tên thư mục "${folder?.name}"`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="folder-name"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Tên thư mục mới
          </label>
          <Input
            id="folder-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nhập tên thư mục mới..."
            autoFocus
            required
          />
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
          >
            Hủy
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={!name.trim() || isLoading || name === folder?.name}
          >
            {isLoading ? 'Đang đổi tên...' : 'Đổi tên'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export const DeleteFolderModal: React.FC<DeleteFolderModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  folder,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      await onConfirm();
      onClose();
    } catch (error) {
      console.error('Failed to delete folder:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Xác nhận xóa thư mục">
      <div className="space-y-4">
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
          <p className="text-sm text-yellow-800">
            Bạn có chắc chắn muốn xóa thư mục{' '}
            <strong>&quot;{folder?.name}&quot;</strong>?
          </p>
          <p className="text-sm text-yellow-700 mt-2">
            Tất cả file sẽ chuyển về thư mục gốc và thư mục con sẽ bị xóa vĩnh
            viễn. Hành động này không thể hoàn tác.
          </p>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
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
            {isLoading ? 'Đang xóa...' : 'Xóa thư mục'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export const MoveFolderModal: React.FC<MoveFolderModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  folder,
  allFolders,
}) => {
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Get available folders (exclude current folder and its descendants)
  const getAvailableFolders = () => {
    if (!folder) return [];

    const isDescendant = (
      candidateFolder: VirtualFolder,
      parentFolder: VirtualFolder
    ): boolean => {
      if (candidateFolder.documentId === parentFolder.documentId) return true;
      if (!candidateFolder.parent) return false;
      return isDescendant(
        candidateFolder.parent as VirtualFolder,
        parentFolder
      );
    };

    return allFolders.filter((f) => !isDescendant(f, folder));
  };

  const availableFolders = getAvailableFolders();

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      await onConfirm(selectedFolderId);
      onClose();
    } catch (error) {
      console.error('Failed to move folder:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Di chuyển thư mục "${folder?.name}"`}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Chọn thư mục đích
          </label>
          <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-md">
            {/* Root option */}
            <div
              className={`flex items-center p-3 hover:bg-gray-50 cursor-pointer border-b ${
                selectedFolderId === null ? 'bg-blue-50 text-blue-600' : ''
              }`}
              onClick={() => setSelectedFolderId(null)}
            >
              <input
                type="radio"
                checked={selectedFolderId === null}
                onChange={() => setSelectedFolderId(null)}
                className="mr-3"
              />
              <span className="text-sm">Thư mục gốc</span>
            </div>

            {/* Available folders */}
            {availableFolders.map((availableFolder) => (
              <div
                key={availableFolder.documentId}
                className={`flex items-center p-3 hover:bg-gray-50 cursor-pointer border-b ${
                  selectedFolderId === availableFolder.documentId
                    ? 'bg-blue-50 text-blue-600'
                    : ''
                }`}
                onClick={() => setSelectedFolderId(availableFolder.documentId)}
              >
                <input
                  type="radio"
                  checked={selectedFolderId === availableFolder.documentId}
                  onChange={() =>
                    setSelectedFolderId(availableFolder.documentId)
                  }
                  className="mr-3"
                />
                <span className="text-sm">{availableFolder.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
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
            variant="primary"
            onClick={handleConfirm}
            disabled={isLoading}
          >
            {isLoading ? 'Đang di chuyển...' : 'Di chuyển'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
