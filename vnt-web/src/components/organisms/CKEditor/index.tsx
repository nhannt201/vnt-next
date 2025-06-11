'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import CKEditor to avoid SSR issues and module duplication
const CKEditorComponent = dynamic(() => import('./CKEditorClient'), {
  ssr: false,
  loading: () => (
    <div className="border border-gray-300 rounded-lg p-4 h-96 flex items-center justify-center">
      <div className="text-gray-500">Đang tải editor...</div>
    </div>
  ),
});

import MediaSelectionModal, {
  MediaSelectionResult,
} from '@/components/organisms/MediaSelectionModal';

interface CKEditorComponentProps {
  data: string;
  onChange: (data: string) => void;
  placeholder?: string;
  disabled?: boolean;
  customCss?: string; // Add custom CSS prop
}

export default function CKEditorComponentWithMedia({
  data,
  onChange,
  placeholder = 'Nhập nội dung bài viết...',
  disabled = false,
  customCss = '', // Add custom CSS prop
}: CKEditorComponentProps) {
  const editorRef = useRef<{
    handleMediaInsert: (url: string, alt?: string) => void;
  } | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showMediaModal, setShowMediaModal] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleMediaSelect = (result: MediaSelectionResult) => {
    if (editorRef.current?.handleMediaInsert && result.imageUrl) {
      editorRef.current.handleMediaInsert(result.imageUrl, result.alt || '');
    }
    setShowMediaModal(false);
  };

  const handleImageInsertRequest = () => {
    setShowMediaModal(true);
  };

  if (!isLoaded) {
    return (
      <div className="border border-gray-300 rounded-lg p-4 h-96 flex items-center justify-center">
        <div className="text-gray-500">Đang tải editor...</div>
      </div>
    );
  }
  return (
    <>
      {/* Inject custom CSS if provided */}
      {customCss && <style dangerouslySetInnerHTML={{ __html: customCss }} />}

      <div
        className="ck-editor-wrapper"
        style={{ overflow: 'visible', position: 'relative', zIndex: 1 }}
      >
        <CKEditorComponent
          ref={editorRef}
          data={data}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          onImageInsertRequest={handleImageInsertRequest}
        />
      </div>

      {/* Media Selection Modal */}
      <MediaSelectionModal
        isOpen={showMediaModal}
        onClose={() => setShowMediaModal(false)}
        onSelect={handleMediaSelect}
        mediaType="image"
        title="Chọn hình ảnh để chèn"
        allowUpload={true}
        allowSizeSelection={true}
        mode="insertion"
      />
    </>
  );
}
