import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MoreVertical, Eye, Edit, Trash2, Move, Download } from 'lucide-react';
import RenameModal from './RenameModal';
import DeleteConfirmModal from './DeleteConfirmModal';

interface MediaActionsProps {
  onSelect: () => void;
  onDelete: () => void;
  onRename: (newName: string) => void;
  onMove: () => void;
  mediaUrl: string;
  mediaName: string;
  buttonClassName?: string;
}

const MediaActions: React.FC<MediaActionsProps> = ({
  onSelect,
  onDelete,
  onRename,
  onMove,
  mediaUrl,
  mediaName,
  buttonClassName = 'p-1 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50',
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setShowMenu(false);
      }
    };

    if (showMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('scroll', () => setShowMenu(false), true);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('scroll', () => setShowMenu(false), true);
    };
  }, [showMenu]);

  const handleToggleMenu = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!showMenu && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setMenuPosition({
        top: rect.bottom + window.scrollY + 4,
        left: rect.right + window.scrollX - 160, // 160px is min-w-40 (40 * 4px)
      });
    }

    setShowMenu(!showMenu);
  };

  const handleMenuAction = (action: () => void) => {
    action();
    setShowMenu(false);
  };

  const DropdownMenu = () => (
    <div
      ref={menuRef}
      className="fixed bg-white border border-gray-200 rounded-md shadow-lg min-w-40 z-[99999]"
      style={{
        top: `${menuPosition.top}px`,
        left: `${menuPosition.left}px`,
      }}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleMenuAction(onSelect);
        }}
        className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2"
      >
        <Eye className="w-4 h-4" />
        Xem chi tiết
      </button>{' '}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setShowMenu(false);
          setShowRenameModal(true);
        }}
        className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2"
      >
        <Edit className="w-4 h-4" />
        Đổi tên
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleMenuAction(onMove);
        }}
        className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2"
      >
        <Move className="w-4 h-4" />
        Di chuyển
      </button>
      <a
        href={mediaUrl}
        download={mediaName}
        onClick={(e) => {
          e.stopPropagation();
          setShowMenu(false);
        }}
        className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 flex items-center gap-2 block"
      >
        <Download className="w-4 h-4" />
        Tải xuống
      </a>{' '}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setShowMenu(false);
          setShowDeleteModal(true);
        }}
        className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 text-red-600 flex items-center gap-2"
      >
        <Trash2 className="w-4 h-4" />
        Xóa
      </button>
    </div>
  );
  return (
    <>
      <button
        ref={buttonRef}
        onClick={handleToggleMenu}
        className={buttonClassName}
      >
        <MoreVertical className="w-4 h-4" />
      </button>

      {showMenu && createPortal(<DropdownMenu />, document.body)}

      <RenameModal
        isOpen={showRenameModal}
        onClose={() => setShowRenameModal(false)}
        onConfirm={(newName) => {
          onRename(newName);
          setShowRenameModal(false);
        }}
        currentName={mediaName}
      />

      <DeleteConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => {
          onDelete();
          setShowDeleteModal(false);
        }}
        fileName={mediaName}
      />
    </>
  );
};

export default MediaActions;
