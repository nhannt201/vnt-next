import React from 'react';
import { RedirectMode } from '@/types/ticket-article';
import Input from '@/components/atoms/Input';
import Switch from '@/components/atoms/Switch';
import { useFormContext } from './FormContext';

export default function SettingsTab() {
  const { formData, errors, updateFormData } = useFormContext();

  return (
    <div className="p-4 space-y-6">
      <div className="max-w-md">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Cài đặt bài viết
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">
              Bài viết nổi bật
            </label>
            <Switch
              checked={formData.is_featured}
              onChange={(checked: boolean) =>
                updateFormData('is_featured', checked)
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">
              Hiển thị mục lục
            </label>
            <Switch
              checked={formData.show_table_of_contents}
              onChange={(checked: boolean) =>
                updateFormData('show_table_of_contents', checked)
              }
            />
          </div>

          {/* Redirect settings - only show when article is not active */}
          {!formData.is_active && (
            <>
              <div className="border-t pt-4 mt-6">
                <h4 className="text-md font-medium text-gray-900 mb-3">
                  Chuyển hướng
                </h4>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">
                      Bật chuyển hướng
                    </label>
                    <Switch
                      checked={formData.redirect_enabled}
                      onChange={(checked: boolean) =>
                        updateFormData('redirect_enabled', checked)
                      }
                    />
                  </div>

                  {formData.redirect_enabled && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Loại chuyển hướng
                        </label>
                        <select
                          value={formData.redirect_mode}
                          onChange={(e) =>
                            updateFormData(
                              'redirect_mode',
                              e.target.value as RedirectMode
                            )
                          }
                          className="w-full border border-gray-300 rounded-md px-3 py-2"
                        >
                          <option value="redirect_301">301 - Permanent</option>
                          <option value="redirect_302">302 - Temporary</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          URL chuyển hướng
                        </label>
                        <Input
                          type="url"
                          value={formData.redirect_url}
                          onChange={(e) =>
                            updateFormData('redirect_url', e.target.value)
                          }
                          placeholder="https://example.com"
                          error={errors.redirect_url}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </>
          )}

          {formData.is_active && (
            <div className="border-t pt-4 mt-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-700">
                  <strong>Lưu ý:</strong> Chức năng chuyển hướng chỉ khả dụng
                  khi bài viết được hủy xuất bản.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
