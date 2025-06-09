import React from 'react';
import { FileText, Film, Music, Image as ImageIcon, Check } from 'lucide-react';
import { MediaFile } from '@/types/media';
import { formatDistance } from 'date-fns';
import { vi } from 'date-fns/locale';
import MediaActions from './MediaActions';

interface MediaListProps {
  media: MediaFile[];
  onSelect: (media: MediaFile) => void;
  onDelete: (id: number) => void;
  onRename: (id: number, name: string) => void;
  onMove: (id: number) => void;
  selectionMode: boolean;
  selectedIds: number[];
  onToggleSelect: (id: number) => void;
}

interface MediaListItemProps {
  media: MediaFile;
  onSelect: () => void;
  onDelete: () => void;
  onRename: (name: string) => void;
  onMove: () => void;
  selectionMode: boolean;
  isSelected: boolean;
  onToggleSelect: () => void;
}

const MediaListItem: React.FC<MediaListItemProps> = ({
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
    if (isImage) return <ImageIcon className="w-8 h-8 text-blue-500" />;
    if (isVideo) return <Film className="w-8 h-8 text-purple-500" />;
    if (isAudio) return <Music className="w-8 h-8 text-green-500" />;
    return <FileText className="w-8 h-8 text-gray-400" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  const formatDate = (dateString: string) => {
    try {
      return formatDistance(new Date(dateString), new Date(), {
        addSuffix: true,
        locale: vi,
      });
    } catch {
      return new Date(dateString).toLocaleDateString('vi-VN');
    }
  };

  const handleRowClick = () => {
    if (selectionMode) {
      onToggleSelect();
    } else {
      onSelect();
    }
  };

  return (
    <tr className={`group hover:bg-gray-50 ${isSelected ? 'bg-blue-50' : ''}`}>
      {/* Selection checkbox */}
      <td className="w-12 px-3 py-4">
        {selectionMode && (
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
        )}
      </td>
      {/* Thumbnail */}
      <td className="w-16 px-3 py-4">
        <div
          className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center cursor-pointer overflow-hidden"
          onClick={handleRowClick}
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
        </div>
      </td>{' '}
      {/* Name */}
      <td className="px-3 py-4">
        <div className="cursor-pointer" onClick={handleRowClick}>
          <p
            className="text-sm font-medium text-gray-900 truncate max-w-xs"
            title={media.name}
          >
            {media.name}
          </p>
          {media.alternativeText && (
            <p
              className="text-xs text-gray-500 truncate max-w-xs"
              title={media.alternativeText}
            >
              {media.alternativeText}
            </p>
          )}
        </div>
      </td>
      {/* Type */}
      <td className="px-3 py-4 text-sm text-gray-500">
        <span className="uppercase">{media.ext}</span>
      </td>
      {/* Size */}
      <td className="px-3 py-4 text-sm text-gray-500">
        {formatFileSize(media.size)}
      </td>
      {/* Dimensions */}
      <td className="px-3 py-4 text-sm text-gray-500">
        {media.width && media.height ? `${media.width} × ${media.height}` : '-'}
      </td>
      {/* Modified */}
      <td className="px-3 py-4 text-sm text-gray-500">
        {formatDate(media.updatedAt)}
      </td>{' '}
      {/* Actions */}
      <td className="w-12 px-3 py-4 relative">
        {!selectionMode && (
          <MediaActions
            onSelect={onSelect}
            onDelete={onDelete}
            onRename={onRename}
            onMove={onMove}
            mediaUrl={media.url}
            mediaName={media.name}
            buttonClassName="p-1 hover:bg-gray-200 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
          />
        )}
      </td>
    </tr>
  );
};

const MediaList: React.FC<MediaListProps> = ({
  media,
  onSelect,
  onDelete,
  onRename,
  onMove,
  selectionMode,
  selectedIds,
  onToggleSelect,
}) => {
  return (
    <div className="overflow-x-auto overflow-y-visible">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="w-12 px-3 py-3"></th> {/* Selection */}
            <th className="w-16 px-3 py-3"></th> {/* Thumbnail */}
            <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Tên
            </th>
            <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Loại
            </th>
            <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Kích thước
            </th>
            <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Kích cỡ
            </th>
            <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Cập nhật
            </th>
            <th className="w-12 px-3 py-3"></th> {/* Actions */}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {media.map((item) => (
            <MediaListItem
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
        </tbody>
      </table>

      {media.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Không có file nào để hiển thị</p>
        </div>
      )}
    </div>
  );
};

export default MediaList;
