import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import Button from '@/components/atoms/Button';
import { uploadMediaFile } from '@/actions/mediaActions';
import { cn } from '@/utils/cn';
import { VirtualFolder } from '@/types/folder';

interface MediaUploaderProps {
  onClose: () => void;
  onUploadComplete: () => void;
  folders: VirtualFolder[];
  defaultFolderId?: string | null;
}

interface UploadFile {
  file: File;
  id: string;
  progress: number;
  status: 'pending' | 'uploading' | 'success' | 'error';
  error?: string;
}

const ALLOWED_FILE_TYPES = [
  // Images
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'image/svg+xml',
  // Videos
  'video/mp4',
  'video/webm',
  'video/avi',
  'video/mov',
  'video/quicktime',
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const MediaUploader: React.FC<MediaUploaderProps> = ({
  onClose,
  onUploadComplete,
  folders,
  defaultFolderId = null,
}) => {
  const [uploadFiles, setUploadFiles] = useState<UploadFile[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(
    defaultFolderId
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Update selectedFolderId when defaultFolderId changes
  useEffect(() => {
    setSelectedFolderId(defaultFolderId);
  }, [defaultFolderId]);

  // Helper function to flatten folder tree for dropdown
  const flattenFolders = (
    folders: VirtualFolder[],
    prefix = ''
  ): { id: string; name: string; level: number }[] => {
    const result: { id: string; name: string; level: number }[] = [];

    folders.forEach((folder) => {
      const level = prefix.split('/').length - 1;
      result.push({
        id: folder.documentId,
        name: folder.name,
        level: Math.max(0, level),
      });

      if (folder.children && folder.children.length > 0) {
        result.push(
          ...flattenFolders(folder.children, `${prefix}${folder.name}/`)
        );
      }
    });

    return result;
  };

  const flatFolders = flattenFolders(folders);
  const getFileIcon = (fileType: string) => {
    // Support both images and videos
    if (fileType.startsWith('video/')) {
      return <ImageIcon className="w-6 h-6" />; // Using ImageIcon for now, can add VideoIcon later
    }
    return <ImageIcon className="w-6 h-6" />;
  };

  const validateFile = (file: File): string | null => {
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      return 'Chỉ cho phép tải lên file ảnh và video (JPEG, PNG, GIF, WebP, SVG, MP4, WebM, AVI, MOV)';
    }
    if (file.size > MAX_FILE_SIZE) {
      return 'File quá lớn (tối đa 10MB)';
    }
    return null;
  };

  const addFiles = useCallback((files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const newUploadFiles: UploadFile[] = [];

    fileArray.forEach((file) => {
      const error = validateFile(file);
      newUploadFiles.push({
        file,
        id: Math.random().toString(36).substr(2, 9),
        progress: 0,
        status: error ? 'error' : 'pending',
        error: error || undefined,
      });
    });

    setUploadFiles((prev) => [...prev, ...newUploadFiles]);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        addFiles(files);
      }
    },
    [addFiles]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files) {
        addFiles(files);
      }
      // Reset input value để có thể chọn lại cùng file
      e.target.value = '';
    },
    [addFiles]
  );

  const removeFile = (id: string) => {
    setUploadFiles((prev) => prev.filter((file) => file.id !== id));
  };

  const uploadSingleFile = async (uploadFile: UploadFile) => {
    try {
      setUploadFiles((prev) =>
        prev.map((f) =>
          f.id === uploadFile.id
            ? { ...f, status: 'uploading', progress: 0 }
            : f
        )
      );
      const formData = new FormData();
      formData.append('files', uploadFile.file);
      if (selectedFolderId) {
        formData.append('folderId', selectedFolderId);
      }

      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setUploadFiles((prev) =>
          prev.map((f) =>
            f.id === uploadFile.id && f.progress < 90
              ? { ...f, progress: f.progress + 10 }
              : f
          )
        );
      }, 200);

      await uploadMediaFile(formData);

      clearInterval(progressInterval);
      setUploadFiles((prev) =>
        prev.map((f) =>
          f.id === uploadFile.id
            ? { ...f, status: 'success', progress: 100 }
            : f
        )
      );
    } catch (error) {
      setUploadFiles((prev) =>
        prev.map((f) =>
          f.id === uploadFile.id
            ? {
                ...f,
                status: 'error',
                error: error instanceof Error ? error.message : 'Upload failed',
              }
            : f
        )
      );
    }
  };

  const handleUploadAll = async () => {
    const pendingFiles = uploadFiles.filter((f) => f.status === 'pending');

    // Upload files in parallel
    await Promise.all(pendingFiles.map(uploadSingleFile));

    // Refresh media list
    onUploadComplete();

    // Close modal after successful upload
    setTimeout(() => {
      onClose();
    }, 1000);
  };

  const retryUpload = (uploadFile: UploadFile) => {
    uploadSingleFile(uploadFile);
  };

  const hasValidFiles = uploadFiles.some((f) => f.status === 'pending');
  const hasUploadingFiles = uploadFiles.some((f) => f.status === 'uploading');
  return (
    <div className="space-y-6">
      {/* Folder Selection */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Chọn thư mục đích
        </label>
        <div className="relative">
          <select
            value={selectedFolderId || ''}
            onChange={(e) => setSelectedFolderId(e.target.value || null)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Thư mục gốc</option>
            {flatFolders.map((folder) => (
              <option key={folder.id} value={folder.id}>
                {'  '.repeat(folder.level)}📁 {folder.name}
              </option>
            ))}
          </select>{' '}
        </div>
      </div>

      {/* Drop Zone */}
      <div
        className={cn(
          'border-2 border-dashed rounded-lg p-8 text-center transition-colors',
          dragOver
            ? 'border-blue-400 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        )}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div className="flex flex-col items-center space-y-4">
          <Upload className="w-12 h-12 text-gray-400" />
          <div>
            <p className="text-lg font-medium text-gray-900">
              Kéo thả file vào đây
            </p>
            <p className="text-sm text-gray-500">hoặc</p>
          </div>
          <Button
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
          >
            Chọn file
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={ALLOWED_FILE_TYPES.join(',')}
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>{' '}
        <div className="mt-4 text-xs text-gray-500">
          <p>Hỗ trợ file ảnh và video: JPG, PNG, MP4</p>
          <p>Kích thước tối đa: 10MB mỗi file</p>
          {selectedFolderId ? (
            <p className="text-blue-600 font-medium">
              📁 Sẽ upload vào:{' '}
              {flatFolders.find((f) => f.id === selectedFolderId)?.name}
            </p>
          ) : (
            <p className="text-blue-600 font-medium">
              📁 Sẽ upload vào: Thư mục gốc (Tất cả file)
            </p>
          )}
        </div>
      </div>

      {/* File List */}
      {uploadFiles.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">
            Danh sách file ({uploadFiles.length})
          </h4>
          <div className="max-h-64 overflow-y-auto space-y-2">
            {uploadFiles.map((uploadFile) => (
              <div
                key={uploadFile.id}
                className="flex items-center space-x-3 p-3 border rounded-lg"
              >
                <div className="flex-shrink-0 text-gray-400">
                  {getFileIcon(uploadFile.file.type)}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {uploadFile.file.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {(uploadFile.file.size / 1024 / 1024).toFixed(2)} MB
                  </p>

                  {/* Progress bar for uploading files */}
                  {uploadFile.status === 'uploading' && (
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div
                          className="bg-blue-600 h-1.5 rounded-full transition-all duration-200"
                          style={{ width: `${uploadFile.progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {uploadFile.progress}% đã tải lên
                      </p>
                    </div>
                  )}

                  {/* Error message */}
                  {uploadFile.status === 'error' && (
                    <p className="text-xs text-red-600 mt-1">
                      {uploadFile.error}
                    </p>
                  )}

                  {/* Success message */}
                  {uploadFile.status === 'success' && (
                    <p className="text-xs text-green-600 mt-1">
                      Tải lên thành công
                    </p>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  {/* Status icon */}
                  {uploadFile.status === 'success' && (
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full" />
                    </div>
                  )}
                  {uploadFile.status === 'error' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => retryUpload(uploadFile)}
                      disabled={hasUploadingFiles}
                    >
                      Thử lại
                    </Button>
                  )}

                  {/* Remove button */}
                  <button
                    onClick={() => removeFile(uploadFile.id)}
                    className="text-gray-400 hover:text-gray-600 p-1"
                    disabled={uploadFile.status === 'uploading'}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-end space-x-3 pt-4 border-t">
        <Button
          variant="outline"
          onClick={onClose}
          disabled={hasUploadingFiles}
        >
          {hasUploadingFiles ? 'Đang tải lên...' : 'Hủy'}
        </Button>
        <Button
          variant="primary"
          onClick={handleUploadAll}
          disabled={!hasValidFiles || hasUploadingFiles}
        >
          {hasUploadingFiles
            ? 'Đang tải lên...'
            : `Tải lên (${uploadFiles.filter((f) => f.status === 'pending').length})`}
        </Button>
      </div>
    </div>
  );
};

export default MediaUploader;
