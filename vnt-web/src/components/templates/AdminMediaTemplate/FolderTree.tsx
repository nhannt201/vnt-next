import React, { useState } from 'react';
import {
  Folder,
  FolderOpen,
  Plus,
  Edit,
  Trash2,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Move,
} from 'lucide-react';
import Button from '@/components/atoms/Button';
import { VirtualFolder } from '@/types/folder';
import {
  CreateFolderModal,
  RenameFolderModal,
  DeleteFolderModal,
  MoveFolderModal,
} from './FolderModal';

interface FolderTreeProps {
  folders: VirtualFolder[];
  selectedFolderId: string | null;
  onSelectFolder: (folderId: string | null) => void;
  onCreateFolder: (name: string, parentId?: string | null) => Promise<void>;
  onRenameFolder: (id: string, name: string) => Promise<void>;
  onDeleteFolder: (id: string) => Promise<void>;
  onMoveFolder: (id: string, targetParentId: string | null) => Promise<void>;
}

interface FolderNodeProps {
  folder: VirtualFolder;
  level: number;
  isSelected: boolean;
  onSelect: () => void;
  allFolders: VirtualFolder[];
  selectedFolderId: string | null;
  onSelectFolder: (folderId: string | null) => void;
  onRenameFolder: (id: string, name: string) => Promise<void>;
  onDeleteFolder: (id: string) => Promise<void>;
  onCreateFolder: (name: string, parentId?: string | null) => Promise<void>;
  onMoveFolder: (id: string, targetParentId: string | null) => Promise<void>;
}

const FolderNode: React.FC<FolderNodeProps> = ({
  folder,
  level,
  isSelected,
  onSelect,
  allFolders,
  selectedFolderId,
  onSelectFolder,
  onRenameFolder,
  onDeleteFolder,
  onCreateFolder,
  onMoveFolder,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const [modalState, setModalState] = useState<{
    type: 'create' | 'rename' | 'delete' | 'move' | null;
    isOpen: boolean;
  }>({ type: null, isOpen: false });

  // Compute children from allFolders
  const children = allFolders.filter(
    (f) => f.parent?.documentId === folder.documentId
  );
  const hasChildren = children.length > 0;

  const openModal = (type: 'create' | 'rename' | 'delete' | 'move') => {
    setModalState({ type, isOpen: true });
    setShowMenu(false);
  };

  const closeModal = () => {
    setModalState({ type: null, isOpen: false });
  };

  const handleCreateFolder = async (name: string) => {
    await onCreateFolder(name, folder.documentId);
    closeModal();
  };

  const handleRenameFolder = async (name: string) => {
    await onRenameFolder(folder.documentId, name);
    closeModal();
  };

  const handleDeleteFolder = async () => {
    await onDeleteFolder(folder.documentId);
    closeModal();
  };

  const handleMoveFolder = async (targetParentId: string | null) => {
    await onMoveFolder(folder.documentId, targetParentId);
    closeModal();
  };

  // Close menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      if (showMenu) {
        setShowMenu(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showMenu]);

  return (
    <div>
      {/* Folder item */}
      <div
        className={`flex items-center gap-1 py-1 px-2 rounded-md hover:bg-gray-100 group relative ${
          isSelected ? 'bg-blue-50 text-blue-600' : ''
        }`}
        style={{ paddingLeft: `${level * 16 + 8}px` }}
      >
        {/* Expand/collapse button */}
        {hasChildren && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex-shrink-0 p-0.5 hover:bg-gray-200 rounded"
          >
            {isExpanded ? (
              <ChevronDown className="w-3 h-3" />
            ) : (
              <ChevronRight className="w-3 h-3" />
            )}
          </button>
        )}

        {/* Folder icon */}
        <div className="flex-shrink-0 ml-1">
          {isExpanded && hasChildren ? (
            <FolderOpen className="w-4 h-4" />
          ) : (
            <Folder className="w-4 h-4" />
          )}
        </div>

        {/* Folder name */}
        <span
          className="flex-1 text-sm cursor-pointer select-none"
          onClick={onSelect}
        >
          {folder.name}
        </span>

        {/* Action menu */}
        <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="p-1 hover:bg-gray-200 rounded"
          >
            <MoreHorizontal className="w-3 h-3 text-gray-600" />
          </button>{' '}
          {showMenu && (
            <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-10 min-w-max">
              <button
                onClick={() => openModal('create')}
                className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Plus className="w-3 h-3" />
                Tạo thư mục con
              </button>
              <button
                onClick={() => openModal('rename')}
                className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Edit className="w-3 h-3" />
                Đổi tên
              </button>
              <button
                onClick={() => openModal('move')}
                className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Move className="w-3 h-3" />
                Di chuyển
              </button>
              <button
                onClick={() => openModal('delete')}
                className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-gray-100 flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Trash2 className="w-3 h-3" />
                Xóa
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Children */}
      {isExpanded && hasChildren && (
        <div>
          {children.map((child) => (
            <FolderNode
              key={child.documentId}
              folder={child}
              level={level + 1}
              isSelected={selectedFolderId === child.documentId}
              onSelect={() => onSelectFolder(child.documentId)}
              allFolders={allFolders}
              selectedFolderId={selectedFolderId}
              onSelectFolder={onSelectFolder}
              onRenameFolder={onRenameFolder}
              onDeleteFolder={onDeleteFolder}
              onCreateFolder={onCreateFolder}
              onMoveFolder={onMoveFolder}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      <CreateFolderModal
        isOpen={modalState.type === 'create' && modalState.isOpen}
        onClose={closeModal}
        onConfirm={handleCreateFolder}
        parentFolder={folder}
      />

      <RenameFolderModal
        isOpen={modalState.type === 'rename' && modalState.isOpen}
        onClose={closeModal}
        onConfirm={handleRenameFolder}
        folder={folder}
      />

      <DeleteFolderModal
        isOpen={modalState.type === 'delete' && modalState.isOpen}
        onClose={closeModal}
        onConfirm={handleDeleteFolder}
        folder={folder}
      />

      <MoveFolderModal
        isOpen={modalState.type === 'move' && modalState.isOpen}
        onClose={closeModal}
        onConfirm={handleMoveFolder}
        folder={folder}
        allFolders={allFolders}
      />
    </div>
  );
};

const FolderTree: React.FC<FolderTreeProps> = ({
  folders,
  selectedFolderId,
  onSelectFolder,
  onCreateFolder,
  onRenameFolder,
  onDeleteFolder,
  onMoveFolder,
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Get root folders (folders without parent)
  const rootFolders = folders.filter((folder) => !folder.parent);

  const handleCreateRootFolder = async (name: string) => {
    await onCreateFolder(name, null);
    setShowCreateModal(false);
  };

  return (
    <div className="space-y-1">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-gray-900">Thư mục</h3>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setShowCreateModal(true)}
          className="h-6 px-2 text-xs"
        >
          <Plus className="w-3 h-3 mr-1" />
          Tạo
        </Button>
      </div>

      {/* All Files option */}
      <div
        className={`flex items-center gap-2 py-1 px-2 rounded-md hover:bg-gray-100 cursor-pointer ${
          selectedFolderId === null ? 'bg-blue-50 text-blue-600' : ''
        }`}
        onClick={() => onSelectFolder(null)}
      >
        <Folder className="w-4 h-4" />
        <span className="text-sm">Tất cả file</span>
      </div>

      {/* Folder tree */}
      {rootFolders.map((folder) => (
        <FolderNode
          key={folder.documentId}
          folder={folder}
          level={0}
          isSelected={selectedFolderId === folder.documentId}
          onSelect={() => onSelectFolder(folder.documentId)}
          allFolders={folders}
          selectedFolderId={selectedFolderId}
          onSelectFolder={onSelectFolder}
          onRenameFolder={onRenameFolder}
          onDeleteFolder={onDeleteFolder}
          onCreateFolder={onCreateFolder}
          onMoveFolder={onMoveFolder}
        />
      ))}

      {/* Create root folder modal */}
      <CreateFolderModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onConfirm={handleCreateRootFolder}
      />
    </div>
  );
};

export default FolderTree;
