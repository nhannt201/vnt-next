import React from 'react';
import TextArea from '@/components/atoms/TextArea';
import { useFormContext } from './FormContext';

export default function CustomCSSTab() {
  const { formData, updateFormData } = useFormContext();

  return (
    <div className="p-4">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Custom CSS
          </label>
          <p className="text-sm text-gray-600 mb-4">
            CSS tùy chỉnh sẽ được áp dụng chỉ cho bài viết này. Hãy cẩn thận khi
            chỉnh sửa.
          </p>
          <TextArea
            value={formData.custom_css || ''}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              updateFormData('custom_css', e.target.value)
            }
            placeholder="/* CSS tùy chỉnh cho bài viết này */
.article-content {
  /* Styles */
}"
            rows={12}
            className="font-mono text-sm"
          />
        </div>
      </div>
    </div>
  );
}
