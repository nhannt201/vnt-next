import React from 'react';
import { Trash2, Move, CheckSquare, X } from 'lucide-react';
import Button from '@/components/atoms/Button';

interface MediaSelectionToolbarProps {
  selectedCount: number;
  onDelete: () => void;
  onMove: () => void;
  onSelectAll: () => void;
  onClearSelection: () => void;
}

const MediaSelectionToolbar: React.FC<MediaSelectionToolbarProps> = ({
  selectedCount,
  onDelete,
  onMove,
  onSelectAll,
  onClearSelection,
}) => {
  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-4 flex items-center space-x-4">
        <div className="flex items-center text-sm text-gray-600">
          <CheckSquare className="w-4 h-4 mr-2" />
          <span className="font-medium">{selectedCount}</span>
          <span className="ml-1">item được chọn</span>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={onSelectAll}>
            Chọn tất cả
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={onMove}
            leftIcon={<Move className="w-4 h-4" />}
          >
            Di chuyển
          </Button>

          <Button
            variant="danger"
            size="sm"
            onClick={onDelete}
            leftIcon={<Trash2 className="w-4 h-4" />}
          >
            Xóa
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            leftIcon={<X className="w-4 h-4" />}
          >
            Hủy chọn
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MediaSelectionToolbar;
