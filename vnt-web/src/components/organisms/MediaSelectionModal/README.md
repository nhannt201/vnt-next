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
- ✅ **Hai chế độ hoạt động**: Selection (chọn ảnh) và Insertion (chèn ảnh)

### Chế độ hoạt động

**Selection Mode (Chế độ chọn ảnh)**

- Dùng để chọn ảnh cho form, gallery, thumbnail
- Click vào ảnh sẽ chọn ngay lập tức với kích thước thumbnail
- Không hiển thị panel chi tiết
- Trả về file và thông tin cơ bản

**Insertion Mode (Chế độ chèn ảnh)**

- Dùng để chèn ảnh vào rich text editor hoặc nội dung
- Click vào ảnh sẽ hiển thị panel chi tiết
- Cho phép chọn kích thước ảnh và chỉnh sửa alt text, caption
- Trả về formatted markup và URL đã được xử lý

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
  // Khởi tạo hook cho chế độ chọn ảnh (selection mode)
  const imageSelection = useMediaSelection({
    mediaType: 'image',
    mode: 'selection', // Chế độ chọn ảnh - click để chọn ngay
    allowSizeSelection: false, // Không cần chọn size trong selection mode
    allowUpload: true,
    multiple: false,
  });

  // Khởi tạo hook cho chế độ chèn ảnh (insertion mode)
  const imageInsertion = useMediaSelection({
    mediaType: 'image',
    mode: 'insertion', // Chế độ chèn ảnh - hiển thị panel chi tiết
    allowSizeSelection: true, // Cho phép chọn size
    allowUpload: true,
    multiple: false,
  });

  // Xử lý khi chọn media (selection mode)
  const handleImageSelect = (result: MediaSelectionResult) => {
    console.log('Selected image:', {
      file: result.file, // MediaFile object
      size: result.size, // 'thumbnail' (default cho selection mode)
    });
    // Sử dụng result.file để hiển thị thumbnail trong form
  };

  // Xử lý khi chèn media (insertion mode)
  const handleImageInsert = (result: MediaSelectionResult) => {
    console.log('Insert image:', {
      file: result.file, // MediaFile object
      size: result.size, // Size đã chọn
      alt: result.alt, // Alt text đã chỉnh sửa
      caption: result.caption, // Caption đã chỉnh sửa
      imageUrl: result.imageUrl, // URL ảnh đã được xử lý theo size
      formattedMarkup: result.formattedMarkup, // HTML markup sẵn sàng chèn
    });
    // Chèn result.formattedMarkup vào editor
  };

  return (
    <div>
      {/* Button cho chế độ chọn ảnh */}
      <Button onClick={() => imageSelection.openModal(handleImageSelect)}>
        Chọn Ảnh Thumbnail
      </Button>

      {/* Button cho chế độ chèn ảnh */}
      <Button onClick={() => imageInsertion.openModal(handleImageInsert)}>
        Chèn Ảnh vào Nội dung
      </Button>

      {/* Modals */}
      <MediaSelectionModal {...imageSelection.modalProps} />
      <MediaSelectionModal {...imageInsertion.modalProps} />
    </div>
  );
};
```

### 3. Sử dụng trực tiếp component

```tsx
const MyComponent = () => {
  const [isSelectionOpen, setIsSelectionOpen] = useState(false);
  const [isInsertionOpen, setIsInsertionOpen] = useState(false);

  const handleSelect = (result: MediaSelectionResult) => {
    console.log('Selected:', result);
    setIsSelectionOpen(false);
  };

  const handleInsert = (result: MediaSelectionResult) => {
    console.log('Insert markup:', result.formattedMarkup);
    console.log('Image URL:', result.imageUrl);
    setIsInsertionOpen(false);
  };

  return (
    <div>
      {/* Selection Mode */}
      <Button onClick={() => setIsSelectionOpen(true)}>Chọn Ảnh</Button>

      <MediaSelectionModal
        isOpen={isSelectionOpen}
        onClose={() => setIsSelectionOpen(false)}
        onSelect={handleSelect}
        mediaType="image"
        mode="selection"
        allowSizeSelection={false}
        title="Chọn Ảnh"
      />

      {/* Insertion Mode */}
      <Button onClick={() => setIsInsertionOpen(true)}>Chèn Ảnh</Button>

      <MediaSelectionModal
        isOpen={isInsertionOpen}
        onClose={() => setIsInsertionOpen(false)}
        onSelect={handleInsert}
        mediaType="image"
        mode="insertion"
        allowSizeSelection={true}
        title="Chèn Ảnh vào Nội dung"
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
| `mode`               | 'selection' \| 'insertion'             | 'selection'  | Chế độ hoạt động          |

### MediaSelectionResult

```tsx
interface MediaSelectionResult {
  file: MediaFile; // Thông tin file
  size?: 'thumbnail' | 'small' | 'medium' | 'large' | 'original'; // Size đã chọn
  alt?: string; // Alt text đã chỉnh sửa
  caption?: string; // Caption đã chỉnh sửa
  // Dành cho insertion mode
  formattedMarkup?: string; // HTML markup sẵn sàng chèn
  imageUrl?: string; // URL ảnh đã được xử lý theo size
}
```

### useMediaSelection Options

```tsx
interface UseMediaSelectionOptions {
  mediaType?: 'image' | 'video' | 'all';
  allowUpload?: boolean;
  allowSizeSelection?: boolean;
  multiple?: boolean;
  mode?: 'selection' | 'insertion';
}
```

### Sử dụng trong Rich Text Editor

```tsx
import {
  MediaInsertButton,
  RichTextToolbar,
} from '@/components/organisms/MediaSelectionModal/MediaInsertButton';

// Sử dụng button đơn lẻ cho insertion mode
const MyEditor = () => {
  const handleInsertMedia = (result: MediaSelectionResult) => {
    // Sử dụng pre-formatted markup từ insertion mode
    const imageMarkup = result.formattedMarkup;
    const imageUrl = result.imageUrl;

    // Chèn trực tiếp vào editor
    insertIntoEditor(imageMarkup);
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

### So sánh các chế độ

| Tính năng          | Selection Mode                   | Insertion Mode                      |
| ------------------ | -------------------------------- | ----------------------------------- |
| **Mục đích**       | Chọn ảnh cho form, gallery       | Chèn ảnh vào nội dung               |
| **UI Behavior**    | Click để chọn ngay               | Click để hiển thị panel chi tiết    |
| **Size Selection** | Không cần thiết                  | Có thể chọn size                    |
| **Alt/Caption**    | Sử dụng giá trị có sẵn           | Có thể chỉnh sửa                    |
| **Kết quả trả về** | File + thông tin cơ bản          | File + Formatted markup + URL       |
| **Use Cases**      | Form upload, thumbnail selection | Rich text editor, content insertion |

### Ví dụ sử dụng trong các tình huống

#### 1. Form Upload (Selection Mode)

```tsx
const ProductForm = () => {
  const [selectedImage, setSelectedImage] = useState<MediaFile | null>(null);

  const imageSelection = useMediaSelection({
    mode: 'selection',
    mediaType: 'image',
    allowSizeSelection: false,
  });

  const handleImageSelect = (result: MediaSelectionResult) => {
    setSelectedImage(result.file);
    // Hiển thị thumbnail trong form
  };

  return (
    <div>
      <Button onClick={() => imageSelection.openModal(handleImageSelect)}>
        Chọn Ảnh Sản phẩm
      </Button>
      {selectedImage && (
        <img
          src={selectedImage.formats?.thumbnail?.url || selectedImage.url}
          alt={selectedImage.alternativeText}
          className="w-20 h-20 object-cover"
        />
      )}
      <MediaSelectionModal {...imageSelection.modalProps} />
    </div>
  );
};
```

#### 2. Rich Text Editor (Insertion Mode)

```tsx
const ContentEditor = () => {
  const [content, setContent] = useState('');

  const imageInsertion = useMediaSelection({
    mode: 'insertion',
    mediaType: 'image',
    allowSizeSelection: true,
  });

  const handleImageInsert = (result: MediaSelectionResult) => {
    // Sử dụng formatted markup có sẵn
    setContent((prev) => prev + result.formattedMarkup);
  };

  return (
    <div>
      <div className="toolbar">
        <Button onClick={() => imageInsertion.openModal(handleImageInsert)}>
          Chèn Ảnh
        </Button>
      </div>

      <textarea value={content} onChange={(e) => setContent(e.target.value)} />

      <MediaSelectionModal {...imageInsertion.modalProps} />
    </div>
  );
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
