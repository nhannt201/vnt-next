import { MediaFile } from '@/types/media';

/**
 * Helper functions for MediaSelectionModal
 */

/**
 * Lấy URL của ảnh theo size
 */
export const getImageUrl = (
  file: MediaFile,
  size: 'thumbnail' | 'small' | 'medium' | 'large' | 'original' = 'original'
): string => {
  if (size === 'original') {
    return file.url;
  }

  if (file.formats && file.formats[size as keyof typeof file.formats]) {
    return file.formats[size as keyof typeof file.formats]?.url || file.url;
  }

  return file.url;
};

/**
 * Lấy danh sách size có sẵn của ảnh
 */
export const getAvailableSizes = (file: MediaFile): string[] => {
  const sizes = ['original'];

  if (file.formats) {
    if (file.formats.large) sizes.unshift('large');
    if (file.formats.medium) sizes.unshift('medium');
    if (file.formats.small) sizes.unshift('small');
    if (file.formats.thumbnail) sizes.unshift('thumbnail');
  }

  return sizes;
};

/**
 * Lấy thông tin kích thước của ảnh theo size
 */
export const getImageDimensions = (
  file: MediaFile,
  size: 'thumbnail' | 'small' | 'medium' | 'large' | 'original' = 'original'
): { width: number; height: number } | null => {
  if (size === 'original') {
    return file.width && file.height
      ? { width: file.width, height: file.height }
      : null;
  }

  if (file.formats && file.formats[size as keyof typeof file.formats]) {
    const format = file.formats[size as keyof typeof file.formats];
    return format?.width && format?.height
      ? { width: format.width, height: format.height }
      : null;
  }

  return null;
};

/**
 * Kiểm tra xem file có phải là ảnh không
 */
export const isImage = (file: MediaFile): boolean => {
  return file.mime ? file.mime.startsWith('image') : false;
};

/**
 * Kiểm tra xem file có phải là video không
 */
export const isVideo = (file: MediaFile): boolean => {
  return file.mime ? file.mime.startsWith('video') : false;
};

/**
 * Format file size thành chuỗi dễ đọc
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Lấy extension của file
 */
export const getFileExtension = (filename: string): string => {
  return filename.split('.').pop()?.toLowerCase() || '';
};

/**
 * Tạo alt text tự động từ tên file
 */
export const generateAltText = (filename: string): string => {
  // Loại bỏ extension và replace các ký tự đặc biệt
  return filename
    .replace(/\.[^/.]+$/, '') // Loại bỏ extension
    .replace(/[_-]/g, ' ') // Thay thế _ và - bằng space
    .replace(/([a-z])([A-Z])/g, '$1 $2') // Thêm space trước chữ hoa
    .toLowerCase()
    .replace(/\b\w/g, (l) => l.toUpperCase()); // Viết hoa chữ cái đầu
};
