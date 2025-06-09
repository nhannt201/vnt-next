import React from 'react';
import MediaSelectionModal, { MediaSelectionResult } from './index';
import { useMediaSelection } from './useMediaSelection';
import Button from '@/components/atoms/Button';
import { Image, Video, FileText } from 'lucide-react';

/**
 * Example component showing how to use MediaSelectionModal
 */
const MediaSelectionExample: React.FC = () => {
  // Hook for image selection
  const imageSelection = useMediaSelection({
    mediaType: 'image',
    allowSizeSelection: true,
    allowUpload: true,
  });

  // Hook for video selection
  const videoSelection = useMediaSelection({
    mediaType: 'video',
    allowUpload: true,
  });

  // Hook for multiple selection
  const multipleSelection = useMediaSelection({
    mediaType: 'all',
    multiple: true,
    allowUpload: true,
  });

  const handleImageSelect = (result: MediaSelectionResult) => {
    console.log('Selected image:', result);
    alert(
      `Đã chọn ảnh: ${result.file.name} (Size: ${result.size}, Alt: ${result.alt})`
    );
  };

  const handleVideoSelect = (result: MediaSelectionResult) => {
    console.log('Selected video:', result);
    alert(`Đã chọn video: ${result.file.name}`);
  };

  const handleMultipleSelect = (result: MediaSelectionResult) => {
    console.log('Selected media:', result);
    alert(`Đã chọn media: ${result.file.name}`);
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-2xl font-bold mb-6">
        Media Selection Modal Examples
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Image Selection */}
        <div className="p-4 border rounded-lg">
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Image className="w-5 h-5" />
            Chọn Ảnh
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Cho phép chọn ảnh với các size khác nhau và chỉnh sửa thông tin.
          </p>
          <Button
            variant="primary"
            onClick={() => imageSelection.openModal(handleImageSelect)}
            leftIcon={<Image className="w-4 h-4" />}
          >
            Chọn Ảnh
          </Button>
        </div>

        {/* Video Selection */}
        <div className="p-4 border rounded-lg">
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Video className="w-5 h-5" />
            Chọn Video
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Cho phép chọn video và chỉnh sửa thông tin.
          </p>
          <Button
            variant="primary"
            onClick={() => videoSelection.openModal(handleVideoSelect)}
            leftIcon={<Video className="w-4 h-4" />}
          >
            Chọn Video
          </Button>
        </div>

        {/* Multiple Selection */}
        <div className="p-4 border rounded-lg">
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Chọn Nhiều
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Cho phép chọn nhiều media cùng lúc.
          </p>
          <Button
            variant="primary"
            onClick={() => multipleSelection.openModal(handleMultipleSelect)}
            leftIcon={<FileText className="w-4 h-4" />}
          >
            Chọn Nhiều Media
          </Button>
        </div>
      </div>

      {/* Modals */}
      <MediaSelectionModal {...imageSelection.modalProps} title="Chọn Ảnh" />

      <MediaSelectionModal {...videoSelection.modalProps} title="Chọn Video" />

      <MediaSelectionModal
        {...multipleSelection.modalProps}
        title="Chọn Media (Nhiều)"
      />
    </div>
  );
};

export default MediaSelectionExample;
