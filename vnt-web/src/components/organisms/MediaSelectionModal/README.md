# MediaSelectionModal

Component modal tái sử dụng để chọn media (ảnh/video) với đầy đủ tính năng.

## Tính năng

- ✅ Hiển thị danh sách thư mục
- ✅ Thanh tìm kiếm media
- ✅ Tải lên media mới
- ✅ Hiển thị danh sách ảnh/video dạng grid
- ✅ Click vào media để xem chi tiết và chỉnh sửa thông tin
- ✅ Chọn size ảnh (thumbnail, small, medium, large, original)
- ✅ Chỉnh sửa alt text và caption
- ✅ Hỗ trợ chọn đơn hoặc chọn nhiều
- ✅ Lọc theo loại media (image, video, all)

## Sử dụng

### 1. Import components

```tsx
import MediaSelectionModal, {
  MediaSelectionResult,
} from '@/components/organisms/MediaSelectionModal';
import { useMediaSelection } from '@/components/organisms/MediaSelectionModal/useMediaSelection';
```

### 2. Sử dụng hook (Recommended)

```tsx
const MyComponent = () => {
  // Khởi tạo hook
  const mediaSelection = useMediaSelection({
    mediaType: 'image', // 'image' | 'video' | 'all'
    allowSizeSelection: true, // Cho phép chọn size ảnh
    allowUpload: true, // Cho phép tải lên
    multiple: false, // Chọn đơn hay nhiều
  });

  // Xử lý khi chọn media
  const handleMediaSelect = (result: MediaSelectionResult) => {
    console.log('Selected media:', {
      file: result.file, // MediaFile object
      size: result.size, // 'thumbnail' | 'small' | 'medium' | 'large' | 'original'
      alt: result.alt, // Alt text
      caption: result.caption, // Caption
    });
  };

  return (
    <div>
      <Button onClick={() => mediaSelection.openModal(handleMediaSelect)}>
        Chọn Ảnh
      </Button>

      <MediaSelectionModal {...mediaSelection.modalProps} />
    </div>
  );
};
```

### 3. Sử dụng trực tiếp component

```tsx
const MyComponent = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (result: MediaSelectionResult) => {
    console.log('Selected:', result);
    setIsOpen(false);
  };

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Chọn Media</Button>

      <MediaSelectionModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSelect={handleSelect}
        mediaType="image"
        allowSizeSelection={true}
        allowUpload={true}
        title="Chọn Ảnh"
      />
    </div>
  );
};
```

## Props

### MediaSelectionModal Props

| Prop                 | Type                                   | Default      | Mô tả                     |
| -------------------- | -------------------------------------- | ------------ | ------------------------- |
| `isOpen`             | boolean                                | -            | Trạng thái hiển thị modal |
| `onClose`            | () => void                             | -            | Callback khi đóng modal   |
| `onSelect`           | (result: MediaSelectionResult) => void | -            | Callback khi chọn media   |
| `mediaType`          | 'image' \| 'video' \| 'all'            | 'all'        | Loại media hiển thị       |
| `title`              | string                                 | 'Chọn Media' | Tiêu đề modal             |
| `allowUpload`        | boolean                                | true         | Cho phép tải lên          |
| `allowSizeSelection` | boolean                                | true         | Cho phép chọn size ảnh    |
| `multiple`           | boolean                                | false        | Chọn nhiều media          |

### MediaSelectionResult

```tsx
interface MediaSelectionResult {
  file: MediaFile; // Thông tin file
  size?: 'thumbnail' | 'small' | 'medium' | 'large' | 'original'; // Size đã chọn
  alt?: string; // Alt text đã chỉnh sửa
  caption?: string; // Caption đã chỉnh sửa
}
```

### useMediaSelection Options

```tsx
interface UseMediaSelectionOptions {
  mediaType?: 'image' | 'video' | 'all';
  allowUpload?: boolean;
  allowSizeSelection?: boolean;
  multiple?: boolean;
}
```

### Sử dụng trong Rich Text Editor

```tsx
import {
  MediaInsertButton,
  RichTextToolbar,
} from '@/components/organisms/MediaSelectionModal/MediaInsertButton';

// Sử dụng button đơn lẻ
const MyEditor = () => {
  const handleInsertMedia = (result: MediaSelectionResult) => {
    // Logic để chèn media vào editor
    const imageUrl =
      result.size && result.size !== 'original'
        ? result.file.formats?.[result.size]?.url
        : result.file.url;

    insertIntoEditor(`<img src="${imageUrl}" alt="${result.alt}" />`);
  };

  return (
    <div>
      <MediaInsertButton
        mediaType="image"
        onInsert={handleInsertMedia}
        label="Chèn Ảnh"
      />
    </div>
  );
};

// Hoặc sử dụng toolbar hoàn chỉnh
const MyRichTextEditor = () => {
  return <RichTextToolbar />;
};
```

## Components Bổ Sung

### MediaInsertButton

Component button để chèn media vào rich text editor.

| Prop        | Type                                   | Default | Mô tả                   |
| ----------- | -------------------------------------- | ------- | ----------------------- |
| `onInsert`  | (result: MediaSelectionResult) => void | -       | Callback khi chọn media |
| `mediaType` | 'image' \| 'video' \| 'all'            | 'image' | Loại media              |
| `label`     | string                                 | Auto    | Label của button        |
| `className` | string                                 | ''      | CSS class               |

### RichTextToolbar

Component toolbar demo cho rich text editor với các button chèn media.

### Chọn ảnh với size

```tsx
const imageSelection = useMediaSelection({
  mediaType: 'image',
  allowSizeSelection: true,
});

const handleImageSelect = (result: MediaSelectionResult) => {
  const imageUrl = getImageUrl(result.file, result.size);
  // Sử dụng imageUrl trong component
};
```

### Chọn video

```tsx
const videoSelection = useMediaSelection({
  mediaType: 'video',
  allowSizeSelection: false,
});

const handleVideoSelect = (result: MediaSelectionResult) => {
  const videoUrl = result.file.url;
  // Sử dụng videoUrl trong component
};
```

### Chọn nhiều media

```tsx
const multipleSelection = useMediaSelection({
  mediaType: 'all',
  multiple: true,
});

const handleMultipleSelect = (result: MediaSelectionResult) => {
  // Sẽ được gọi nhiều lần cho mỗi file được chọn
  console.log('Each selected file:', result);
};
```

## Styling

Component sử dụng Tailwind CSS và có thể tùy chỉnh thông qua className:

```tsx
<MediaSelectionModal
  className="custom-modal-style"
  // ...other props
/>
```

## Dependencies

- React
- Lucide React (icons)
- Tailwind CSS
- @/components/atoms/Modal
- @/components/atoms/Button
- @/components/atoms/Input
- @/actions/virtualFolderActions
- @/actions/mediaActions
- @/types/media
- @/types/folder
