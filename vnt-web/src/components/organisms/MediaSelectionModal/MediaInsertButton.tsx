import React, { useState } from 'react';
import Button from '@/components/atoms/Button';
import MediaSelectionModal, {
  MediaSelectionResult,
} from '@/components/organisms/MediaSelectionModal';
import { useMediaSelection } from '@/components/organisms/MediaSelectionModal/useMediaSelection';
import { Image as ImageIcon, Plus } from 'lucide-react';

/**
 * Component ví dụ để insert media vào rich text editor hoặc content
 */
interface MediaInsertButtonProps {
  onInsert: (result: MediaSelectionResult) => void;
  mediaType?: 'image' | 'video' | 'all';
  label?: string;
  className?: string;
}

const MediaInsertButton: React.FC<MediaInsertButtonProps> = ({
  onInsert,
  mediaType = 'image',
  label,
  className = '',
}) => {
  const mediaSelection = useMediaSelection({
    mediaType,
    mode: 'insertion', // Use insertion mode for content insertion
    allowSizeSelection: mediaType === 'image',
    allowUpload: true,
  });

  const handleSelect = (result: MediaSelectionResult) => {
    onInsert(result);
  };

  const getButtonLabel = () => {
    if (label) return label;
    switch (mediaType) {
      case 'image':
        return 'Chèn Ảnh';
      case 'video':
        return 'Chèn Video';
      default:
        return 'Chèn Media';
    }
  };

  const getIcon = () => {
    switch (mediaType) {
      case 'image':
        return <ImageIcon className="w-4 h-4" />;
      case 'video':
        return <ImageIcon className="w-4 h-4" />;
      default:
        return <Plus className="w-4 h-4" />;
    }
  };

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => mediaSelection.openModal(handleSelect)}
        leftIcon={getIcon()}
        className={className}
      >
        {getButtonLabel()}
      </Button>

      <MediaSelectionModal
        {...mediaSelection.modalProps}
        title={getButtonLabel()}
      />
    </>
  );
};

/**
 * Component ví dụ rich text editor toolbar
 */
const RichTextToolbar: React.FC = () => {
  const [content, setContent] = useState('');
  const insertMedia = (result: MediaSelectionResult) => {
    // Use the pre-formatted markup if available (insertion mode)
    let mediaHtml = result.formattedMarkup || '';

    // Fallback for compatibility
    if (!mediaHtml) {
      if (result.file.mime?.startsWith('image')) {
        const imageUrl =
          result.size &&
          result.size !== 'original' &&
          result.file.formats?.[result.size]?.url
            ? result.file.formats[result.size]?.url
            : result.file.url;

        mediaHtml = `<img src="${imageUrl}" alt="${result.alt || ''}" ${result.caption ? `title="${result.caption}"` : ''} />`;
      } else if (result.file.mime?.startsWith('video')) {
        mediaHtml = `<video src="${result.file.url}" controls ${result.caption ? `title="${result.caption}"` : ''}></video>`;
      }
    }

    setContent((prev) => prev + '\n' + mediaHtml);
  };

  return (
    <div className="border border-gray-300 rounded-lg">
      {/* Toolbar */}
      <div className="border-b border-gray-300 p-2 flex gap-2">
        <MediaInsertButton mediaType="image" onInsert={insertMedia} />
        <MediaInsertButton mediaType="video" onInsert={insertMedia} />
        <MediaInsertButton
          mediaType="all"
          label="Chèn Media"
          onInsert={insertMedia}
        />
      </div>

      {/* Content Area */}
      <div className="p-4">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Nội dung sẽ được chèn vào đây..."
          className="w-full h-32 border border-gray-300 rounded p-2 resize-none"
        />

        {content && (
          <div className="mt-4">
            <h4 className="font-medium mb-2">Preview HTML:</h4>
            <pre className="bg-gray-100 p-2 rounded text-xs overflow-x-auto">
              {content}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export { MediaInsertButton, RichTextToolbar };
export default MediaInsertButton;
