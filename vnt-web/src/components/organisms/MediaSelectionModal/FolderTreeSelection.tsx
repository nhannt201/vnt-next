import React, { useState, useMemo, useCallback } from 'react';
import { Folder, FolderOpen, ChevronRight, ChevronDown } from 'lucide-react';
import { VirtualFolder } from '@/types/folder';

interface FolderTreeSelectionProps {
  folders: VirtualFolder[];
  selectedFolderId: string | null;
  onSelectFolder: (folderId: string | null) => void;
}

interface FolderNodeProps {
  folder: VirtualFolder;
  level: number;
  isSelected: boolean;
  onSelect: () => void;
  allFolders: VirtualFolder[];
  selectedFolderId: string | null;
  onSelectFolder: (folderId: string | null) => void;
}

const FolderNode: React.FC<FolderNodeProps> = React.memo(
  ({
    folder,
    level,
    isSelected,
    onSelect,
    allFolders,
    selectedFolderId,
    onSelectFolder,
  }) => {
    const [isExpanded, setIsExpanded] = useState(true);

    // Memoize children computation để tránh tính toán lại mỗi lần render
    const children = useMemo(
      () =>
        allFolders.filter((f) => f.parent?.documentId === folder.documentId),
      [allFolders, folder.documentId]
    );
    const hasChildren = children.length > 0;

    // Memoize click handler để tránh tạo function mới mỗi lần render
    const handleToggleExpand = useCallback(
      (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsExpanded(!isExpanded);
      },
      [isExpanded]
    );
    return (
      <div>
        {/* Folder item */}
        <div
          className={`flex items-center gap-1 py-1 px-2 rounded cursor-pointer hover:bg-gray-100 ${
            isSelected ? 'bg-blue-50 text-blue-700' : ''
          }`}
          style={{ paddingLeft: `${level * 16 + 8}px` }}
          onClick={onSelect}
        >
          {/* Expand/collapse button */}
          {hasChildren && (
            <button
              onClick={handleToggleExpand}
              className="flex-shrink-0 p-0.5 hover:bg-gray-200 rounded"
            >
              {isExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </button>
          )}

          {/* Spacing for folders without children */}
          {!hasChildren && <div className="w-4 flex-shrink-0" />}

          {/* Folder icon */}
          <div className="flex-shrink-0">
            {isExpanded && hasChildren ? (
              <FolderOpen className="w-4 h-4" />
            ) : (
              <Folder className="w-4 h-4" />
            )}
          </div>

          {/* Folder name */}
          <span className="flex-1 text-sm select-none">{folder.name}</span>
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
              />
            ))}
          </div>
        )}
      </div>
    );
  }
);

FolderNode.displayName = 'FolderNode';

const FolderTreeSelection: React.FC<FolderTreeSelectionProps> = React.memo(
  ({ folders, selectedFolderId, onSelectFolder }) => {
    // Memoize root folders computation để tránh tính toán lại mỗi lần render
    const rootFolders = useMemo(
      () => folders.filter((folder) => !folder.parent),
      [folders]
    );

    return (
      <div className="space-y-0">
        {/* All Files option */}
        <div
          className={`flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-gray-100 ${
            selectedFolderId === null ? 'bg-blue-50 text-blue-700' : ''
          }`}
          onClick={() => onSelectFolder(null)}
        >
          <Folder className="w-4 h-4" />
          <span className="text-sm">Thư mục gốc</span>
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
          />
        ))}
      </div>
    );
  }
);

FolderTreeSelection.displayName = 'FolderTreeSelection';

export default FolderTreeSelection;
