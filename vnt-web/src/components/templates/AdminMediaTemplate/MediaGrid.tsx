import React from 'react';
import { FileText, Film, Music, Check } from 'lucide-react';
import Button from '@/components/atoms/Button';
import { MediaFile } from '@/types/media';
import { Pagination } from '@/types/strapi';
import MediaActions from './MediaActions';

interface MediaGridProps {
  media: MediaFile[];
  onSelect: (media: MediaFile) => void;
  onDelete: (id: number) => void;
  onRename: (id: number, name: string) => void;
  onMove: (id: number) => void;
  pagination: Pagination;
  onPageChange: (page: number) => void;
  selectionMode: boolean;
  selectedIds: number[];
  onToggleSelect: (id: number) => void;
}

interface MediaItemProps {
  media: MediaFile;
  onSelect: () => void;
  onDelete: () => void;
  onRename: (name: string) => void;
  onMove: () => void;
  selectionMode: boolean;
  isSelected: boolean;
  onToggleSelect: () => void;
}

const MediaItem: React.FC<MediaItemProps> = ({
  media,
  onSelect,
  onDelete,
  onRename,
  onMove,
  selectionMode,
  isSelected,
  onToggleSelect,
}) => {
  const isImage = media.mime.startsWith('image/');
  const isVideo = media.mime.startsWith('video/');
  const isAudio = media.mime.startsWith('audio/');

  const getFileIcon = () => {
    if (isVideo) return <Film className="w-8 h-8 text-gray-400" />;
    if (isAudio) return <Music className="w-8 h-8 text-gray-400" />;
    return <FileText className="w-8 h-8 text-gray-400" />;
  };
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleItemClick = () => {
    if (selectionMode) {
      onToggleSelect();
    } else {
      onSelect();
    }
  };

  return (
    <div className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
      {/* Selection checkbox */}
      {selectionMode && (
        <div className="absolute top-2 left-2 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSelect();
            }}
            className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
              isSelected
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-white border-gray-300 hover:border-blue-400'
            }`}
          >
            {isSelected && <Check className="w-4 h-4" />}
          </button>
        </div>
      )}{' '}
      {/* Action menu */}
      {!selectionMode && (
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          {' '}
          <MediaActions
            onSelect={onSelect}
            onDelete={onDelete}
            onRename={onRename}
            onMove={onMove}
            mediaUrl={media.url}
            mediaName={media.name}
            buttonClassName="p-1 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50"
          />
        </div>
      )}
      {/* Media preview */}
      <div
        className="aspect-square bg-gray-50 flex items-center justify-center cursor-pointer"
        onClick={handleItemClick}
      >
        {isImage ? (
          <img
            src={media.url}
            alt={media.alternativeText || media.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          getFileIcon()
        )}
      </div>{' '}
      {/* Media info */}
      <div className="p-3">
        <h4
          className="text-sm font-medium text-gray-900 truncate cursor-pointer"
          onClick={handleItemClick}
          title={media.name}
        >
          {media.name}
        </h4>

        <div className="mt-1 space-y-1">
          <p className="text-xs text-gray-500">{formatFileSize(media.size)}</p>
          {media.width && media.height && (
            <p className="text-xs text-gray-500">
              {media.width} × {media.height}
            </p>
          )}
          <p className="text-xs text-gray-500 uppercase">{media.ext}</p>
        </div>
      </div>
    </div>
  );
};

const MediaGrid: React.FC<MediaGridProps> = ({
  media,
  onSelect,
  onDelete,
  onRename,
  onMove,
  pagination,
  onPageChange,
  selectionMode,
  selectedIds,
  onToggleSelect,
}) => {
  return (
    <div>
      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {media.map((item) => (
          <MediaItem
            key={item.id}
            media={item}
            onSelect={() => onSelect(item)}
            onDelete={() => onDelete(item.id)}
            onRename={(name) => onRename(item.id, name)}
            onMove={() => onMove(item.id)}
            selectionMode={selectionMode}
            isSelected={selectedIds.includes(item.id)}
            onToggleSelect={() => onToggleSelect(item.id)}
          />
        ))}
      </div>

      {/* Pagination */}
      {pagination && pagination.pageCount > 1 && (
        <div className="mt-6 flex justify-center">
          <div className="flex flex-wrap justify-center gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(Math.max(1, pagination.page - 1))}
              disabled={pagination.page === 1}
            >
              Trước
            </Button>

            {/* Page numbers */}
            {Array.from(
              { length: Math.min(5, pagination.pageCount) },
              (_, i) => {
                const page =
                  Math.max(
                    1,
                    Math.min(pagination.pageCount - 4, pagination.page - 2)
                  ) + i;

                if (page > pagination.pageCount) return null;

                return (
                  <Button
                    key={page}
                    variant={pagination.page === page ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => onPageChange(page)}
                  >
                    {page}
                  </Button>
                );
              }
            )}

            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                onPageChange(
                  Math.min(pagination.pageCount, pagination.page + 1)
                )
              }
              disabled={pagination.page === pagination.pageCount}
            >
              Sau
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaGrid;
