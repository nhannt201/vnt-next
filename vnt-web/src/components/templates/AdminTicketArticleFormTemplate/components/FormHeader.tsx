import React from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft, Eye } from 'lucide-react';
import Button from '@/components/atoms/Button';
import { TicketArticleDocument } from '@/types/ticket-article';

interface FormHeaderProps {
  mode: 'create' | 'edit';
  article?: TicketArticleDocument;
  formData: { is_active: boolean };
  onPreview?: () => void;
  onSaveDraft: () => void;
  onPublish: () => void;
  onUnpublish: () => void;
  isPublishing: boolean;
  isUnpublishing: boolean;
}

export default function FormHeader({
  mode,
  article,
  formData,
  onPreview,
  onSaveDraft,
  onPublish,
  onUnpublish,
  isPublishing,
  isUnpublishing,
}: FormHeaderProps) {
  const router = useRouter();

  return (
    <div
      className="flex items-center justify-between"
      style={{ zIndex: 10, position: 'relative' }}
    >
      <div className="flex items-center space-x-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {mode === 'create' ? 'Tạo bài viết mới' : 'Chỉnh sửa bài viết'}
          </h1>
          {mode === 'edit' && article && (
            <p className="text-gray-600 mt-1">
              ID: {article.documentId} • Tạo ngày{' '}
              {new Date(article.createdAt).toLocaleDateString('vi-VN')}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-3">
        {' '}
        {/* Draft/Publish buttons for edit mode */}
        {mode === 'edit' && article && (
          <>
            <Button
              type="button"
              variant="outline"
              onClick={onSaveDraft}
              className="inline-flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Lưu nháp
            </Button>
            {formData.is_active ? (
              <Button
                type="button"
                variant="outline"
                onClick={onUnpublish}
                disabled={isUnpublishing}
                className="inline-flex items-center gap-2"
              >
                {isUnpublishing && (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
                )}
                Hủy xuất bản
              </Button>
            ) : (
              <Button
                type="button"
                variant="primary"
                onClick={onPublish}
                disabled={isPublishing}
                className="inline-flex items-center gap-2"
              >
                {isPublishing && (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                )}
                <Save className="w-4 h-4" />
                Xuất bản
              </Button>
            )}
          </>
        )}
        {/* Draft/Publish buttons for create mode */}
        {mode === 'create' && (
          <>
            <Button
              type="button"
              variant="outline"
              onClick={onSaveDraft}
              className="inline-flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Lưu nháp
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={onPublish}
              disabled={isPublishing}
              className="inline-flex items-center gap-2"
            >
              {isPublishing && (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              )}
              <Save className="w-4 h-4" />
              Xuất bản
            </Button>
          </>
        )}
        {onPreview && (
          <Button
            type="button"
            variant="outline"
            onClick={onPreview}
            className="inline-flex items-center gap-2"
          >
            <Eye className="w-4 h-4" />
            Xem trước
          </Button>
        )}
      </div>
    </div>
  );
}
