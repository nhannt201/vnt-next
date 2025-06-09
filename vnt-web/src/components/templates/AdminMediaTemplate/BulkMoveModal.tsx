import React, { useState } from 'react';
import { Move, FolderIcon } from 'lucide-react';
import Modal from '@/components/atoms/Modal';
import Button from '@/components/atoms/Button';
import { VirtualFolder } from '@/types/folder';

interface BulkMoveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (targetFolderId: string | null) => void;
  folders: VirtualFolder[];
  selectedCount: number;
}

const BulkMoveModal: React.FC<BulkMoveModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  folders,
  selectedCount,
}) => {
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);

  const handleConfirm = () => {
    onConfirm(selectedFolderId);
    onClose();
  };
  const renderFolderTree = () => {
    // Simple approach: show all folders in a flat list with indentation
    // This is similar to how the single file move modal works
    return folders.map((folder) => {
      // Calculate indentation level based on parent chain
      let level = 0;
      let currentFolder = folder;
      while (currentFolder.parent && level < 10) {
        // Prevent infinite loop
        level++;
        currentFolder =
          folders.find(
            (f) => f.documentId === currentFolder.parent?.documentId
          ) || currentFolder;
        if (!currentFolder || currentFolder === folder) break;
      }

      return (
        <div key={folder.documentId} style={{ marginLeft: level * 20 }}>
          <div
            className={`flex items-center p-2 rounded cursor-pointer hover:bg-gray-100 ${
              selectedFolderId === folder.documentId
                ? 'bg-blue-50 border-l-4 border-blue-500'
                : ''
            }`}
            onClick={() => setSelectedFolderId(folder.documentId)}
          >
            <FolderIcon className="w-4 h-4 mr-2 text-gray-500" />
            <span className="text-sm">{folder.name}</span>
          </div>
        </div>
      );
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Di chuyển file" size="md">
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            <Move className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900">
              Di chuyển {selectedCount} file được chọn
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Chọn thư mục đích để di chuyển {selectedCount} file đã chọn
            </p>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Thư mục đích
          </label>

          <div className="border rounded-md p-3 max-h-64 overflow-y-auto">
            {/* Root folder option */}
            <div
              className={`flex items-center p-2 rounded cursor-pointer hover:bg-gray-100 ${
                selectedFolderId === null
                  ? 'bg-blue-50 border-l-4 border-blue-500'
                  : ''
              }`}
              onClick={() => setSelectedFolderId(null)}
            >
              <FolderIcon className="w-4 h-4 mr-2 text-gray-500" />
              <span className="text-sm font-medium">📁 Thư mục gốc</span>
            </div>{' '}
            {/* Folder tree */}
            {renderFolderTree()}
          </div>

          {folders.length === 0 && (
            <p className="text-sm text-gray-500 text-center py-4">
              Chưa có thư mục nào. File sẽ được di chuyển về thư mục gốc.
            </p>
          )}
        </div>{' '}
        {selectedFolderId && (
          <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
            <p className="text-sm text-blue-800">
              <strong>Thư mục đích:</strong>{' '}
              {folders.find((f) => f.documentId === selectedFolderId)?.name}
            </p>
          </div>
        )}
        <div className="flex justify-end space-x-3 pt-4">
          <Button variant="outline" onClick={onClose}>
            Hủy
          </Button>
          <Button variant="primary" onClick={handleConfirm}>
            Di chuyển {selectedCount} file
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default BulkMoveModal;
