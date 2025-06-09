import React from 'react';
import { Search, Grid, List, CheckSquare, Square } from 'lucide-react';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';

interface MediaFilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  viewType: 'grid' | 'list';
  onViewTypeChange: (type: 'grid' | 'list') => void;
  isSelectionMode: boolean;
  onToggleSelectionMode: () => void;
  onSelectAll: () => void;
  selectedCount: number;
}

const MediaFilterBar: React.FC<MediaFilterBarProps> = ({
  search,
  onSearchChange,
  viewType,
  onViewTypeChange,
  isSelectionMode,
  onToggleSelectionMode,
  onSelectAll,
  selectedCount,
}) => {
  return (
    <div className="mb-6 space-y-4">
      {/* Top row with search and view controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            type="text"
            placeholder="Tìm kiếm file..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* View controls and selection toggle */}
        <div className="flex items-center gap-2">
          {/* Selection mode toggle */}
          <Button
            variant={isSelectionMode ? 'primary' : 'outline'}
            size="sm"
            onClick={onToggleSelectionMode}
            leftIcon={
              isSelectionMode ? (
                <CheckSquare className="w-4 h-4" />
              ) : (
                <Square className="w-4 h-4" />
              )
            }
          >
            Chọn
          </Button>

          {/* View type buttons */}
          <div className="flex border border-gray-300 rounded-md overflow-hidden">
            <Button
              variant={viewType === 'grid' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => onViewTypeChange('grid')}
              className="rounded-none border-0"
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewType === 'list' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => onViewTypeChange('list')}
              className="rounded-none border-0 border-l border-gray-300"
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Selection info bar */}
      {isSelectionMode && (
        <div className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded-md p-3">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">
              {selectedCount > 0
                ? `Đã chọn ${selectedCount} file`
                : 'Chế độ chọn đã bật - Click vào file để chọn'}
            </span>
          </div>

          {selectedCount === 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={onSelectAll}
              className="text-blue-600 border-blue-300 hover:bg-blue-100"
            >
              Chọn tất cả
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default MediaFilterBar;
