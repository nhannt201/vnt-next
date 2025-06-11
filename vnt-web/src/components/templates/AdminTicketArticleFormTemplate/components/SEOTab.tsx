'use client';

import React from 'react';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import { useFormContext } from './FormContext';

export default function SEOTab() {
  const { formData, updateFormData } = useFormContext();

  // Lấy domain hiện tại phía client
  let domain = '';
  if (typeof window !== 'undefined') {
    domain = window.location.host;
  }

  // Hàm để strip HTML tags từ richtext description
  const stripHtmlTags = (html: string) => {
    if (typeof window !== 'undefined') {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = html;
      return tempDiv.textContent || tempDiv.innerText || '';
    }
    // Fallback for SSR - simple regex replace
    return html.replace(/<[^>]*>/g, '');
  };

  return (
    <div className="p-4 space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Meta Title (SEO)
            </label>
            <Input
              type="text"
              value={formData.meta_title}
              onChange={(e) => updateFormData('meta_title', e.target.value)}
              placeholder="Tiêu đề SEO (tối đa 60 ký tự)"
              maxLength={60}
            />
            <p className="text-xs text-gray-500 mt-1">
              {formData.meta_title.length}/60 ký tự
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Meta Description (SEO)
            </label>
            <TextArea
              value={formData.meta_description}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                updateFormData('meta_description', e.target.value)
              }
              placeholder="Mô tả SEO (tối đa 160 ký tự)"
              rows={3}
              maxLength={160}
            />
            <p className="text-xs text-gray-500 mt-1">
              {formData.meta_description.length}/160 ký tự
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {/* SEO Preview */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Xem trước kết quả tìm kiếm
            </label>
            <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <div className="space-y-1">
                <h3 className="text-blue-600 text-lg font-medium">
                  {formData.meta_title || formData.title || 'Tiêu đề bài viết'}
                </h3>
                <p className="text-green-600 text-sm">
                  {domain}/{formData.slug || 'slug'}
                </p>{' '}
                <p className="text-gray-600 text-sm">
                  {formData.meta_description ||
                    stripHtmlTags(formData.description) ||
                    'Mô tả bài viết sẽ hiển thị ở đây...'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
