import React from 'react';
import dynamic from 'next/dynamic';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Button from '@/components/atoms/Button';
import { useFormContext } from './FormContext';

const CKEditorWithMedia = dynamic(
  () => import('@/components/organisms/CKEditor'),
  {
    ssr: false,
    loading: () => <div>Đang tải editor...</div>,
  }
);

interface ContentTabProps {
  onThumbnailSelect: () => void;
  setSlugGenerated: (value: boolean) => void;
}

export default function ContentTab({
  onThumbnailSelect,
  setSlugGenerated,
}: ContentTabProps) {
  const {
    formData,
    errors,
    updateFormData,
    isCheckingSlug,
    slugExists,
    slugError,
    thumbnailMediaFile,
  } = useFormContext();
  return (
    <div className="p-4 space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tiêu đề bài viết <span className="text-red-500">*</span>
            </label>
            <Input
              type="text"
              value={formData.title}
              onChange={(e) => updateFormData('title', e.target.value)}
              placeholder="Nhập tiêu đề bài viết"
              error={errors.title}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Slug <span className="text-red-500">*</span>
            </label>
            <Input
              type="text"
              value={formData.slug}
              onChange={(e) => {
                updateFormData('slug', e.target.value);
                setSlugGenerated(true);
              }}
              placeholder="url-bai-viet"
              error={errors.slug}
            />
            <div className="mt-1 space-y-1">
              <p className="text-xs text-gray-500">URL: /{formData.slug}</p>
              {isCheckingSlug && (
                <p className="text-xs text-blue-600">
                  <span className="inline-block animate-spin mr-1">⋯</span>
                  Đang kiểm tra slug...
                </p>
              )}
              {slugExists && (
                <p className="text-xs text-red-600">
                  ⚠️ Slug này đã được sử dụng
                </p>
              )}
              {slugError && (
                <p className="text-xs text-red-600">⚠️ {slugError}</p>
              )}
              {!isCheckingSlug &&
                !slugExists &&
                !slugError &&
                formData.slug && (
                  <p className="text-xs text-green-600">
                    ✓ Slug có thể sử dụng
                  </p>
                )}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Keywords (SEO)
            </label>
            <TextArea
              value={formData.keywords}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                updateFormData('keywords', e.target.value)
              }
              placeholder="Từ khóa SEO, phân cách bằng dấu phẩy"
              rows={2}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ảnh đại diện
            </label>
            <div className="space-y-3">
              {formData.thumbnail && (
                <div className="border border-gray-200 rounded-lg p-3">
                  <div className="flex items-center space-x-3">
                    <div className="h-16 w-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                      {thumbnailMediaFile ? (
                        <img
                          src={`${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${thumbnailMediaFile.url}`}
                          alt={
                            thumbnailMediaFile.alternativeText || 'Ảnh đại diện'
                          }
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                          <span className="text-xs text-gray-500">
                            ID: {formData.thumbnail}
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">
                      Đã chọn ảnh đại diện
                    </p>
                  </div>
                </div>
              )}
              <Button
                type="button"
                variant="outline"
                onClick={onThumbnailSelect}
                className="w-full"
              >
                {formData.thumbnail
                  ? 'Thay đổi ảnh đại diện'
                  : 'Chọn ảnh đại diện'}
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {' '}
          {/* Description Editor */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mô tả ngắn
            </label>
            <div style={{ maxWidth: '840px', position: 'relative' }}>
              {' '}
              <div className="description-editor-wrapper">
                <CKEditorWithMedia
                  data={formData.description}
                  onChange={(content: string) =>
                    updateFormData('description', content)
                  }
                  placeholder="Nhập mô tả ngắn về bài viết..."
                  customCss={formData.custom_css}
                />
              </div>
            </div>
            {errors.description && (
              <p className="text-red-500 text-sm mt-2">{errors.description}</p>
            )}
          </div>{' '}
          {/* Content Editor */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nội dung bài viết <span className="text-red-500">*</span>
            </label>
            <div style={{ maxWidth: '840px', position: 'relative' }}>
              {' '}
              <div className="content-editor-wrapper">
                <CKEditorWithMedia
                  data={formData.content}
                  onChange={(content: string) =>
                    updateFormData('content', content)
                  }
                  placeholder="Nhập nội dung bài viết..."
                  customCss={formData.custom_css}
                />
              </div>
            </div>
            {errors.content && (
              <p className="text-red-500 text-sm mt-2">{errors.content}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
