import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Search,
  Upload,
  Image as ImageIcon,
  Video,
  FileText,
  Check,
  ChevronLeft,
  Info,
} from 'lucide-react';
import Modal from '@/components/atoms/Modal';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import FolderTreeSelection from './FolderTreeSelection';
import { MediaFile } from '@/types/media';
import { VirtualFolder } from '@/types/folder';
import {
  getVirtualFolders,
  getFilesFromVirtualFolder,
} from '@/actions/virtualFolderActions';
import { uploadMediaFile } from '@/actions/mediaActions';
import {
  getImageUrl,
  getAvailableSizes,
  formatFileSize,
  generateAltText,
  isImage,
  isVideo,
} from './utils';

export interface MediaSelectionResult {
  file: MediaFile;
  size?: 'thumbnail' | 'small' | 'medium' | 'large' | 'original';
  alt?: string;
  caption?: string;
  // For insertion mode
  formattedMarkup?: string;
  imageUrl?: string;
}

interface MediaSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (result: MediaSelectionResult) => void;
  mediaType?: 'image' | 'video' | 'all';
  title?: string;
  allowUpload?: boolean;
  allowSizeSelection?: boolean;
  multiple?: boolean;
  mode?: 'selection' | 'insertion'; // New prop for mode
}

const MediaSelectionModal: React.FC<MediaSelectionModalProps> = ({
  isOpen,
  onClose,
  onSelect,
  mediaType = 'all',
  title = 'Chọn Media',
  allowUpload = true,
  allowSizeSelection = true,
  multiple = false,
  mode = 'selection', // Default to selection mode
}) => {
  const [folders, setFolders] = useState<VirtualFolder[]>([]);
  const [currentFolder, setCurrentFolder] = useState<string | null>(null);
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedFile, setSelectedFile] = useState<MediaFile | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<MediaFile[]>([]);
  const [showDetails, setShowDetails] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  // Form state for selected file
  const [fileAlt, setFileAlt] = useState('');
  const [fileCaption, setFileCaption] = useState('');
  const [selectedSize, setSelectedSize] = useState<
    'thumbnail' | 'small' | 'medium' | 'large' | 'original'
  >('original');

  // Ref để track trạng thái loading và tránh gọi API trùng lặp
  const loadingRef = useRef(false);
  const lastLoadedFolderRef = useRef<string | null | undefined>(undefined);
  // Load folders on mount
  useEffect(() => {
    if (isOpen) {
      loadFolders();
      loadMediaFiles(currentFolder);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, currentFolder]);

  // Reset selection state when folder changes
  useEffect(() => {
    // Reset media selection khi chuyển folder
    setSelectedFile(null);
    setSelectedFiles([]);
    setShowDetails(false);
    setFileAlt('');
    setFileCaption('');
    setSelectedSize('original');
    // Reset loading refs để cho phép load folder mới
    lastLoadedFolderRef.current = undefined;
  }, [currentFolder]);
  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setSelectedFile(null);
      setSelectedFiles([]);
      setShowDetails(false);
      setFileAlt('');
      setFileCaption('');
      setSelectedSize('original');
      // Reset loading refs
      loadingRef.current = false;
      lastLoadedFolderRef.current = undefined;
    }
  }, [isOpen]);

  const loadFolders = useCallback(async () => {
    try {
      const response = await getVirtualFolders();
      setFolders(response.data || []);
    } catch (error) {
      console.error('Error loading folders:', error);
    }
  }, []);
  const loadMediaFiles = useCallback(
    async (folderId: string | null) => {
      // Tránh gọi API trùng lặp
      if (loadingRef.current || lastLoadedFolderRef.current === folderId) {
        return;
      }

      loadingRef.current = true;
      lastLoadedFolderRef.current = folderId;
      setLoading(true);

      try {
        const response = await getFilesFromVirtualFolder(
          folderId,
          1,
          100,
          search
        );
        let files = response.data || [];

        // Filter by media type
        if (mediaType !== 'all') {
          files = files.filter(
            (file) => file.mime && file.mime.startsWith(mediaType)
          );
        }

        setMediaFiles(files);
      } catch (error) {
        console.error('Error loading media files:', error);
        setMediaFiles([]);
      } finally {
        setLoading(false);
        loadingRef.current = false;
      }
    },
    [search, mediaType]
  ); // Debounced search - chỉ search khi modal đang mở và search term thay đổi
  useEffect(() => {
    if (!isOpen) return;

    // Reset ref khi search thay đổi để cho phép search mới
    lastLoadedFolderRef.current = undefined;

    const timer = setTimeout(() => {
      loadMediaFiles(currentFolder);
    }, 300);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, loadMediaFiles, isOpen]); // Bỏ currentFolder khỏi đây vì đã có useEffect riêng cho việc chuyển folder

  // Load media files khi chuyển folder (không debounce)
  useEffect(() => {
    if (isOpen && currentFolder !== lastLoadedFolderRef.current) {
      loadMediaFiles(currentFolder);
    }
  }, [currentFolder, loadMediaFiles, isOpen]);
  const handleFileSelect = (file: MediaFile) => {
    if (multiple) {
      const isSelected = selectedFiles.some((f) => f.id === file.id);
      if (isSelected) {
        setSelectedFiles((prev) => prev.filter((f) => f.id !== file.id));
      } else {
        setSelectedFiles((prev) => [...prev, file]);
      }
    } else {
      setSelectedFile(file);
      setFileAlt(file.alternativeText || generateAltText(file.name));
      setFileCaption(file.caption || '');

      // For selection mode, don't show details panel - just select immediately
      if (mode === 'selection') {
        const result: MediaSelectionResult = {
          file,
          size: 'thumbnail', // Default to thumbnail for selection mode
          alt: file.alternativeText,
          caption: file.caption,
        };
        onSelect(result);
        onClose();
      } else {
        // For insertion mode, show details panel
        setShowDetails(true);
      }
    }
  };
  const handleUpload = async (files: FileList) => {
    if (!files.length) return;

    setUploadProgress(0);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append('files', file);

        if (currentFolder) {
          formData.append('folderId', currentFolder);
        }

        await uploadMediaFile(formData);
        setUploadProgress(((i + 1) / files.length) * 100);
      }

      // Reset loading refs để force reload media files
      loadingRef.current = false;
      lastLoadedFolderRef.current = undefined;

      // Reload media files để hiển thị ảnh mới upload
      await loadMediaFiles(currentFolder);
    } catch (error) {
      console.error('Error uploading files:', error);
    } finally {
      setUploadProgress(null);
    }
  };
  const handleConfirmSelection = () => {
    if (multiple && selectedFiles.length > 0) {
      // Handle multiple selection (for future extension)
      selectedFiles.forEach((file) => {
        const result: MediaSelectionResult = {
          file,
          size: selectedSize,
          alt: file.alternativeText,
          caption: file.caption,
        };

        if (mode === 'insertion') {
          // Add insertion-specific data
          const imageUrl = getImageUrl(file, selectedSize);
          result.imageUrl = imageUrl;
          result.formattedMarkup = `<img src="${imageUrl}" alt="${file.alternativeText || ''}" ${file.caption ? `title="${file.caption}"` : ''} />`;
        }

        onSelect(result);
      });
    } else if (selectedFile) {
      const result: MediaSelectionResult = {
        file: selectedFile,
        size: selectedSize,
        alt: fileAlt,
        caption: fileCaption,
      };

      if (mode === 'insertion') {
        // Add insertion-specific data
        const imageUrl = getImageUrl(selectedFile, selectedSize);
        result.imageUrl = imageUrl;
        result.formattedMarkup = `<img src="${imageUrl}" alt="${fileAlt || ''}" ${fileCaption ? `title="${fileCaption}"` : ''} />`;
      }

      onSelect(result);
    }
    onClose();
  };
  const getCurrentFolderName = () => {
    if (!currentFolder) return 'Thư mục gốc';
    const folder = folders.find((f) => f.documentId === currentFolder);
    return folder?.name || 'Thư mục không xác định';
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="xl"
      className="max-w-6xl"
    >
      <div className="flex h-[70vh]">
        {' '}
        {/* Left Sidebar - Folders */}
        <div className="w-64 border-r border-gray-200 p-4 overflow-y-auto">
          <h3 className="font-medium text-gray-900 mb-3">Thư mục</h3>

          {/* Hierarchical Folder Tree */}
          <FolderTreeSelection
            folders={folders}
            selectedFolderId={currentFolder}
            onSelectFolder={setCurrentFolder}
          />
        </div>
        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Toolbar */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                {showDetails && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowDetails(false)}
                    leftIcon={<ChevronLeft className="w-4 h-4" />}
                  >
                    Quay lại
                  </Button>
                )}
                <h4 className="font-medium text-gray-900">
                  {showDetails ? 'Chi tiết Media' : getCurrentFolderName()}
                </h4>
              </div>

              {allowUpload && !showDetails && (
                <div>
                  <input
                    type="file"
                    multiple
                    accept={
                      mediaType === 'image'
                        ? 'image/*'
                        : mediaType === 'video'
                          ? 'video/*'
                          : 'image/*,video/*'
                    }
                    onChange={(e) =>
                      e.target.files && handleUpload(e.target.files)
                    }
                    className="hidden"
                    id="file-upload"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      document.getElementById('file-upload')?.click()
                    }
                    leftIcon={<Upload className="w-4 h-4" />}
                  >
                    Tải lên
                  </Button>
                </div>
              )}
            </div>

            {!showDetails && (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Tìm kiếm media..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
            )}

            {uploadProgress !== null && (
              <div className="mt-2">
                <div className="bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  Đang tải lên... {Math.round(uploadProgress)}%
                </p>
              </div>
            )}
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-hidden">
            {showDetails && selectedFile ? (
              /* File Details Panel */
              <div className="h-full flex">
                {/* Image Preview */}
                <div className="flex-1 p-4 flex items-center justify-center bg-gray-50">
                  {' '}
                  {isImage(selectedFile) ? (
                    <img
                      src={getImageUrl(selectedFile, selectedSize)}
                      alt={selectedFile.alternativeText || selectedFile.name}
                      className="max-w-full max-h-full object-contain rounded"
                    />
                  ) : isVideo(selectedFile) ? (
                    <video
                      src={selectedFile.url}
                      controls
                      className="max-w-full max-h-full rounded"
                    />
                  ) : (
                    <div className="flex flex-col items-center text-gray-400">
                      <FileText className="w-16 h-16 mb-2" />
                      <p>{selectedFile.name}</p>
                    </div>
                  )}
                </div>

                {/* Info Panel */}
                <div className="w-80 p-4 border-l border-gray-200 overflow-y-auto">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">
                        Thông tin file
                      </h4>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>
                          <strong>Tên:</strong> {selectedFile.name}
                        </p>
                        <p>
                          <strong>Kích thước:</strong>{' '}
                          {formatFileSize(selectedFile.size)}
                        </p>
                        {selectedFile.width && selectedFile.height && (
                          <p>
                            <strong>Kích thước ảnh:</strong>{' '}
                            {selectedFile.width} x {selectedFile.height}px
                          </p>
                        )}
                        <p>
                          <strong>Định dạng:</strong> {selectedFile.ext}
                        </p>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Alt text
                      </label>
                      <Input
                        value={fileAlt}
                        onChange={(e) => setFileAlt(e.target.value)}
                        placeholder="Mô tả ảnh..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Caption
                      </label>
                      <Input
                        value={fileCaption}
                        onChange={(e) => setFileCaption(e.target.value)}
                        placeholder="Chú thích..."
                      />
                    </div>{' '}
                    {allowSizeSelection &&
                      selectedFile.mime?.startsWith('image') &&
                      mode === 'insertion' && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Kích thước ảnh
                          </label>
                          <div className="space-y-2">
                            {getAvailableSizes(selectedFile).map((size) => (
                              <label key={size} className="flex items-center">
                                <input
                                  type="radio"
                                  name="imageSize"
                                  value={size}
                                  checked={selectedSize === size}
                                  onChange={(e) =>
                                    setSelectedSize(
                                      e.target.value as
                                        | 'thumbnail'
                                        | 'small'
                                        | 'medium'
                                        | 'large'
                                        | 'original'
                                    )
                                  }
                                  className="mr-2"
                                />
                                <span className="text-sm capitalize">
                                  {size}
                                </span>
                                {size !== 'original' &&
                                  selectedFile.formats?.[
                                    size as keyof typeof selectedFile.formats
                                  ] && (
                                    <span className="text-xs text-gray-500 ml-2">
                                      (
                                      {
                                        selectedFile.formats[
                                          size as keyof typeof selectedFile.formats
                                        ]?.width
                                      }
                                      x
                                      {
                                        selectedFile.formats[
                                          size as keyof typeof selectedFile.formats
                                        ]?.height
                                      }
                                      )
                                    </span>
                                  )}
                              </label>
                            ))}
                          </div>
                        </div>
                      )}
                    <div className="pt-4 border-t border-gray-200">
                      {' '}
                      <Button
                        variant="primary"
                        onClick={handleConfirmSelection}
                        className="w-full"
                        leftIcon={<Check className="w-4 h-4" />}
                      >
                        {mode === 'insertion' ? 'Chèn Media' : 'Chọn Media'}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Media Grid */
              <div className="p-4 h-full overflow-y-auto">
                {loading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-gray-500">Đang tải...</div>
                  </div>
                ) : mediaFiles.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-gray-500">
                    <ImageIcon className="w-16 h-16 mb-4" />
                    <p>Không có media nào trong thư mục này</p>
                    {search && (
                      <p className="text-sm">Thử thay đổi từ khóa tìm kiếm</p>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {mediaFiles.map((file) => (
                      <div
                        key={file.id}
                        className={`relative group cursor-pointer border-2 border-transparent rounded-lg overflow-hidden transition-all duration-200 ${
                          mode === 'selection'
                            ? 'hover:border-green-400 hover:shadow-lg hover:scale-105'
                            : 'hover:border-blue-300'
                        } ${
                          multiple &&
                          selectedFiles.some((f) => f.id === file.id)
                            ? 'border-blue-500'
                            : ''
                        }`}
                        onClick={() => handleFileSelect(file)}
                      >
                        <div className="aspect-square bg-gray-100 flex items-center justify-center">
                          {' '}
                          {isImage(file) ? (
                            <img
                              src={file.formats?.thumbnail?.url || file.url}
                              alt={file.alternativeText || file.name}
                              className="w-full h-full object-cover"
                            />
                          ) : isVideo(file) ? (
                            <div className="relative w-full h-full bg-black flex items-center justify-center">
                              <Video className="w-8 h-8 text-white" />
                              <video
                                src={file.url}
                                className="absolute inset-0 w-full h-full object-cover opacity-50"
                                muted
                              />
                            </div>
                          ) : (
                            <FileText className="w-8 h-8 text-gray-400" />
                          )}
                        </div>{' '}
                        {/* Overlay */}
                        <div
                          className={`absolute inset-0 transition-all duration-200 flex items-center justify-center ${
                            mode === 'selection'
                              ? 'bg-black/0 group-hover:bg-green-500/80'
                              : 'bg-black/0 group-hover:bg-black/60'
                          }`}
                        >
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            {mode === 'selection' ? (
                              <div className="flex flex-col items-center gap-2">
                                <Check className="w-8 h-8 text-white" />
                                <span className="text-white text-sm font-medium">
                                  Chọn
                                </span>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center gap-2">
                                <Info className="w-6 h-6 text-white" />
                                <span className="text-white text-xs">
                                  Chi tiết
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        {/* Selection indicator */}
                        {multiple &&
                          selectedFiles.some((f) => f.id === file.id) && (
                            <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                              <Check className="w-4 h-4 text-white" />
                            </div>
                          )}{' '}
                        <div
                          className={`p-2 transition-colors duration-200 ${
                            mode === 'selection'
                              ? 'group-hover:bg-green-50'
                              : ''
                          }`}
                        >
                          <p
                            className={`text-xs truncate transition-colors duration-200 ${
                              mode === 'selection'
                                ? 'text-gray-600 group-hover:text-green-700 group-hover:font-medium'
                                : 'text-gray-600'
                            }`}
                            title={file.name}
                          >
                            {file.name}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          {multiple && selectedFiles.length > 0 && !showDetails && (
            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  Đã chọn {selectedFiles.length} media
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedFiles([])}
                  >
                    Hủy chọn
                  </Button>
                  <Button
                    variant="primary"
                    onClick={handleConfirmSelection}
                    leftIcon={<Check className="w-4 h-4" />}
                  >
                    Chọn ({selectedFiles.length})
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default MediaSelectionModal;
