'use client';

import React from 'react';
import { AlertTriangle } from 'lucide-react';

import { TicketArticleDocument } from '@/types/ticket-article';
import Modal from '@/components/atoms/Modal';
import Button from '@/components/atoms/Button';

interface TicketArticleDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  article: TicketArticleDocument | null;
  loading?: boolean;
}

export default function TicketArticleDeleteModal({
  isOpen,
  onClose,
  onConfirm,
  article,
  loading = false,
}: TicketArticleDeleteModalProps) {
  if (!article) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Xóa bài viết" size="md">
      <div className="space-y-4">
        {/* Warning Icon */}
        <div className="flex justify-center">
          <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
            <AlertTriangle className="h-6 w-6 text-red-600" />
          </div>
        </div>

        {/* Content */}
        <div className="text-center space-y-3">
          <h3 className="text-lg font-medium text-gray-900">
            Bạn có chắc chắn muốn xóa bài viết này?
          </h3>

          <div className="bg-gray-50 rounded-lg p-4 text-left">
            <div className="space-y-2">
              <div>
                <span className="text-sm font-medium text-gray-700">
                  Tiêu đề:
                </span>
                <p className="text-sm text-gray-900 mt-1">{article.title}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-700">Slug:</span>
                <p className="text-sm text-gray-500 mt-1">/{article.slug}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-700">
                  Lượt xem:
                </span>
                <p className="text-sm text-gray-900 mt-1">
                  {article.view_count.toLocaleString()} lượt xem
                </p>
              </div>
            </div>
          </div>

          <div className="text-sm text-gray-600">
            <p className="font-medium text-red-600 mb-2">
              ⚠️ Hành động này không thể hoàn tác!
            </p>
            <p>
              Bài viết sẽ bị xóa vĩnh viễn khỏi hệ thống. Tất cả dữ liệu liên
              quan bao gồm nội dung, hình ảnh, và thống kê sẽ bị mất.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={loading}
          >
            Hủy bỏ
          </Button>
          <Button
            type="button"
            variant="danger"
            onClick={onConfirm}
            disabled={loading}
            className="inline-flex items-center gap-2"
          >
            {loading && (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            )}
            Xóa bài viết
          </Button>
        </div>
      </div>
    </Modal>
  );
}
