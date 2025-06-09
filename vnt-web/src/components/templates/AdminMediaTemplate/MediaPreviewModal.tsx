import React, { useState } from 'react';
import {
  Download,
  Edit3,
  Trash2,
  Move,
  Calendar,
  FileText,
  User,
} from 'lucide-react';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Modal from '@/components/atoms/Modal';
import { MediaFile } from '@/types/media';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { formatFileSize } from '@/utils/formatters';

interface MediaPreviewModalProps {
  media: MediaFile;
  onClose: () => void;
  onUpdate: (fields: {
    name?: string;
    alternativeText?: string;
    caption?: string;
  }) => void;
  onDelete?: () => void;
  onMove?: () => void;
}

const MediaPreviewModal: React.FC<MediaPreviewModalProps> = ({
  media,
  onClose,
  onUpdate,
  onDelete,
  onMove,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: media.name || '',
    alternativeText: media.alternativeText || '',
    caption: media.caption || '',
  });

  const isImage = media.mime?.startsWith('image/');
  const isVideo = media.mime?.startsWith('video/');

  const handleSave = () => {
    onUpdate(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: media.name || '',
      alternativeText: media.alternativeText || '',
      caption: media.caption || '',
    });
    setIsEditing(false);
  };

  const handleDownload = () => {
    if (media.url) {
      const link = document.createElement('a');
      link.href = media.url;
      link.download = media.name || 'download';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Chi tiết Media" size="xl">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Preview Section */}
        <div className="flex-1">
          <div className="bg-gray-100 rounded-lg overflow-hidden">
            {isImage ? (
              <img
                src={media.url}
                alt={media.alternativeText || media.name}
                className="w-full h-auto max-h-96 object-contain"
              />
            ) : isVideo ? (
              <video
                controls
                className="w-full h-auto max-h-96"
                preload="metadata"
              >
                <source src={media.url} type={media.mime} />
                Trình duyệt không hỗ trợ video.
              </video>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-500">
                <div className="text-center">
                  <FileText className="w-16 h-16 mx-auto mb-4" />
                  <p className="text-lg font-medium">{media.name}</p>
                  <p className="text-sm">{media.mime}</p>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center mt-4">
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownload}
                leftIcon={<Download className="w-4 h-4" />}
              >
                Tải xuống
              </Button>
              {onMove && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onMove}
                  leftIcon={<Move className="w-4 h-4" />}
                >
                  Di chuyển
                </Button>
              )}
            </div>

            <div className="flex space-x-2">
              <Button
                variant={isEditing ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
                leftIcon={<Edit3 className="w-4 h-4" />}
              >
                {isEditing ? 'Đang chỉnh sửa' : 'Chỉnh sửa'}
              </Button>
              {onDelete && (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={onDelete}
                  leftIcon={<Trash2 className="w-4 h-4" />}
                >
                  Xóa
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Information Section */}
        <div className="w-full lg:w-80 space-y-6">
          {/* File Information */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-3 flex items-center">
              <FileText className="w-4 h-4 mr-2" />
              Thông tin file
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Kích thước:</span>
                <span className="font-medium">
                  {formatFileSize(media.size)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Định dạng:</span>
                <span className="font-medium">{media.ext}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">MIME type:</span>
                <span className="font-medium text-xs">{media.mime}</span>
              </div>
              {media.width && media.height && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Kích thước:</span>
                  <span className="font-medium">
                    {media.width} × {media.height}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Edit Form */}
          <div className="space-y-4">
            <h3 className="font-medium text-gray-900">Thông tin chi tiết</h3>

            {isEditing ? (
              <>
                <Input
                  label="Tên file"
                  value={editData.name}
                  onChange={(e) =>
                    setEditData({ ...editData, name: e.target.value })
                  }
                  placeholder="Nhập tên file"
                />
                <Input
                  label="Văn bản thay thế (Alt text)"
                  value={editData.alternativeText}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      alternativeText: e.target.value,
                    })
                  }
                  placeholder="Mô tả cho trình đọc màn hình"
                />
                <TextArea
                  label="Chú thích"
                  value={editData.caption}
                  onChange={(e) =>
                    setEditData({ ...editData, caption: e.target.value })
                  }
                  placeholder="Chú thích cho media"
                  rows={3}
                />

                <div className="flex space-x-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleSave}
                    className="flex-1"
                  >
                    Lưu
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCancel}
                    className="flex-1"
                  >
                    Hủy
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tên file
                  </label>
                  <p className="text-sm text-gray-900">
                    {media.name || 'Chưa có tên'}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Văn bản thay thế
                  </label>
                  <p className="text-sm text-gray-900">
                    {media.alternativeText || 'Chưa có mô tả'}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Chú thích
                  </label>
                  <p className="text-sm text-gray-900">
                    {media.caption || 'Chưa có chú thích'}
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Metadata */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-3 flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              Metadata
            </h3>
            <div className="space-y-2 text-sm">
              {media.createdAt && (
                <div>
                  <span className="text-gray-600">Tạo lúc:</span>
                  <p className="font-medium">
                    {format(new Date(media.createdAt), 'dd/MM/yyyy HH:mm', {
                      locale: vi,
                    })}
                  </p>
                </div>
              )}
              {media.updatedAt && (
                <div>
                  <span className="text-gray-600">Cập nhật lúc:</span>
                  <p className="font-medium">
                    {format(new Date(media.updatedAt), 'dd/MM/yyyy HH:mm', {
                      locale: vi,
                    })}
                  </p>
                </div>
              )}{' '}
              {media.createdBy && (
                <div className="flex items-center">
                  <User className="w-3 h-3 mr-1 text-gray-400" />
                  <span className="text-gray-600">Tạo bởi:</span>
                  <p className="font-medium ml-1">
                    {typeof media.createdBy === 'string'
                      ? media.createdBy
                      : media.createdBy.username ||
                        media.createdBy.email ||
                        'Unknown'}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* URL for copying */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL
            </label>
            <div className="flex">
              <input
                type="text"
                value={media.url || ''}
                readOnly
                className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md text-sm bg-gray-50"
              />
              <button
                onClick={() => {
                  if (media.url) {
                    navigator.clipboard.writeText(media.url);
                  }
                }}
                className="px-3 py-2 border border-l-0 border-gray-300 rounded-r-md text-sm bg-gray-100 hover:bg-gray-200"
              >
                Copy
              </button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default MediaPreviewModal;
