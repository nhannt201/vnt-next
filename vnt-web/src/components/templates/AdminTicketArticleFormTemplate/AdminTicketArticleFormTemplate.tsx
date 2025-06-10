'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft, Eye, Globe, Settings, Code } from 'lucide-react';

import {
  TicketArticleDocument,
  CreateTicketArticleData,
  UpdateTicketArticleData,
  ArticleType,
  TripType,
  Continent,
  RedirectMode,
} from '@/types/ticket-article';
import { CountryDocument } from '@/types/country';
import { ProvinceDocument } from '@/types/province';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Switch from '@/components/atoms/Switch';
import MediaSelectionModal, {
  MediaSelectionResult,
} from '@/components/organisms/MediaSelectionModal';
import dynamic from 'next/dynamic';

const CKEditorWithMedia = dynamic(
  () => import('@/components/organisms/CKEditor'),
  {
    ssr: false,
    loading: () => <div>Đang tải editor...</div>,
  }
);

interface AdminTicketArticleFormTemplateProps {
  article?: TicketArticleDocument;
  countries: CountryDocument[];
  provinces: ProvinceDocument[];
  onSave: (data: CreateTicketArticleData) => Promise<void>;
  onPreview?: () => void;
  loading?: boolean;
  mode: 'create' | 'edit';
}

interface FormData {
  title: string;
  slug: string;
  description: string;
  content: string;
  custom_css: string;
  thumbnail?: string;
  keywords: string;
  is_featured: boolean;
  show_table_of_contents: boolean;
  is_active: boolean;
  redirect_enabled: boolean;
  redirect_mode: RedirectMode;
  redirect_url: string;
  article_type: ArticleType;
  continent?: Continent;
  country?: string;
  province?: string;
  trip_type: TripType;
  meta_title: string;
  meta_description: string;
}

export default function AdminTicketArticleFormTemplate({
  article,
  countries,
  provinces,
  onSave,
  onPreview,
  loading = false,
  mode,
}: AdminTicketArticleFormTemplateProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('content');
  const [showThumbnailModal, setShowThumbnailModal] = useState(false);
  const [slugGenerated, setSlugGenerated] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    title: '',
    slug: '',
    description: '',
    content: '',
    custom_css: '',
    keywords: '',
    is_featured: false,
    show_table_of_contents: true,
    is_active: true,
    redirect_enabled: false,
    redirect_mode: 'redirect_301',
    redirect_url: '',
    article_type: 'international',
    trip_type: 'round-trip',
    meta_title: '',
    meta_description: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initialize form data
  useEffect(() => {
    if (article) {
      setFormData({
        title: article.title || '',
        slug: article.slug || '',
        description: article.description || '',
        content: article.content || '',
        custom_css: article.custom_css || '',
        thumbnail:
          typeof article.thumbnail === 'object' && article.thumbnail
            ? String(article.thumbnail.id || '')
            : '',
        keywords: article.keywords || '',
        is_featured: article.is_featured || false,
        show_table_of_contents: article.show_table_of_contents || true,
        is_active: article.is_active || true,
        redirect_enabled: article.redirect_enabled || false,
        redirect_mode: article.redirect_mode || 'redirect_301',
        redirect_url: article.redirect_url || '',
        article_type: article.article_type || 'international',
        continent: article.continent,
        country:
          typeof article.country === 'string'
            ? article.country
            : article.country && typeof article.country === 'object'
              ? String(article.country.documentId || '')
              : '',
        province:
          typeof article.province === 'string'
            ? article.province
            : article.province && typeof article.province === 'object'
              ? String(article.province.documentId || '')
              : '',
        trip_type: article.trip_type || 'round-trip',
        meta_title: article.meta_title || '',
        meta_description: article.meta_description || '',
      });
    }
  }, [article]);

  // Auto-generate slug from title
  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[àáạảãâầấậẩẫăằắặẳẵ]/g, 'a')
      .replace(/[èéẹẻẽêềếệểễ]/g, 'e')
      .replace(/[ìíịỉĩ]/g, 'i')
      .replace(/[òóọỏõôồốộổỗơờớợởỡ]/g, 'o')
      .replace(/[ùúụủũưừứựửữ]/g, 'u')
      .replace(/[ỳýỵỷỹ]/g, 'y')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };
  const updateFormData = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Auto-generate slug when title changes (only for new articles)
    if (
      field === 'title' &&
      mode === 'create' &&
      !slugGenerated &&
      typeof value === 'string'
    ) {
      const newSlug = generateSlug(value);
      setFormData((prev) => ({
        ...prev,
        slug: newSlug,
      }));
    }

    // Clear error when field is updated
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Tiêu đề không được để trống';
    }

    if (!formData.slug.trim()) {
      newErrors.slug = 'Slug không được để trống';
    } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
      newErrors.slug = 'Slug chỉ được chứa chữ thường, số và dấu gạch ngang';
    }

    if (!formData.content.trim()) {
      newErrors.content = 'Nội dung không được để trống';
    }

    if (formData.redirect_enabled && !formData.redirect_url.trim()) {
      newErrors.redirect_url =
        'URL chuyển hướng không được để trống khi bật chuyển hướng';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }
    try {
      // Transform form data to match CreateTicketArticleData/UpdateTicketArticleData structure
      const articleData: CreateTicketArticleData | UpdateTicketArticleData = {
        title: formData.title,
        slug: formData.slug,
        description: formData.description || undefined,
        content: formData.content,
        custom_css: formData.custom_css || undefined,
        keywords: formData.keywords || undefined,
        is_featured: formData.is_featured,
        show_table_of_contents: formData.show_table_of_contents,
        is_active: formData.is_active,
        redirect_enabled: formData.redirect_enabled,
        redirect_mode: formData.redirect_mode,
        redirect_url: formData.redirect_url || undefined,
        article_type: formData.article_type,
        continent: formData.continent,
        country: formData.country || undefined,
        province: formData.province || undefined,
        trip_type: formData.trip_type,
        meta_title: formData.meta_title || undefined,
        meta_description: formData.meta_description || undefined,
      };

      // Only include thumbnail if it exists (as number ID)
      if (formData.thumbnail) {
        (articleData as CreateTicketArticleData).thumbnail = parseInt(
          formData.thumbnail,
          10
        );
      }

      await onSave(articleData as CreateTicketArticleData);
    } catch (error) {
      console.error('Error saving article:', error);
    }
  };
  const handleThumbnailSelect = (result: MediaSelectionResult) => {
    updateFormData('thumbnail', String(result.file.id));
    setShowThumbnailModal(false);
  };

  const filteredProvinces = provinces.filter((province) =>
    formData.country
      ? typeof province.country === 'string'
        ? province.country === formData.country
        : province.country?.id === formData.country
      : true
  );

  const tabs = [
    { id: 'content', label: 'Nội dung', icon: Globe },
    { id: 'seo', label: 'SEO & Meta', icon: Eye },
    { id: 'settings', label: 'Cài đặt', icon: Settings },
    { id: 'css', label: 'Custom CSS', icon: Code },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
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
            </h1>{' '}
            {mode === 'edit' && article && (
              <p className="text-gray-600 mt-1">
                ID: {article.documentId} • Tạo ngày{' '}
                {new Date(article.createdAt).toLocaleDateString('vi-VN')}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center space-x-3">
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
          <Button
            type="submit"
            form="article-form"
            disabled={loading}
            className="inline-flex items-center gap-2"
          >
            {loading && (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            )}
            <Save className="w-4 h-4" />
            {mode === 'create' ? 'Tạo bài viết' : 'Lưu thay đổi'}
          </Button>
        </div>
      </div>

      <form id="article-form" onSubmit={handleSubmit} className="space-y-6">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg border border-gray-200">
          {/* Content Tab */}
          {activeTab === 'content' && (
            <div className="p-6 space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tiêu đề <span className="text-red-500">*</span>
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
                    <p className="text-xs text-gray-500 mt-1">
                      URL: /ve-may-bay/{formData.slug}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mô tả ngắn
                    </label>{' '}
                    <TextArea
                      value={formData.description}
                      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                        updateFormData('description', e.target.value)
                      }
                      placeholder="Mô tả ngắn về bài viết..."
                      rows={3}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ảnh đại diện
                    </label>
                    <div className="space-y-3">
                      {formData.thumbnail && (
                        <div className="border border-gray-200 rounded-lg p-3">
                          <p className="text-sm text-gray-600">
                            Đã chọn ảnh đại diện
                          </p>
                        </div>
                      )}
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowThumbnailModal(true)}
                        className="w-full"
                      >
                        {formData.thumbnail
                          ? 'Thay đổi ảnh đại diện'
                          : 'Chọn ảnh đại diện'}
                      </Button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Keywords (SEO)
                    </label>{' '}
                    <TextArea
                      value={formData.keywords}
                      onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                        updateFormData('keywords', e.target.value)
                      }
                      placeholder="Từ khóa SEO, phân cách bằng dấu phẩy"
                      rows={2}
                    />
                  </div>

                  {/* Quick Settings */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700">
                        Bài viết nổi bật
                      </label>{' '}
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
                      </label>{' '}
                      <Switch
                        checked={formData.show_table_of_contents}
                        onChange={(checked: boolean) =>
                          updateFormData('show_table_of_contents', checked)
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700">
                        Kích hoạt bài viết
                      </label>{' '}
                      <Switch
                        checked={formData.is_active}
                        onChange={(checked: boolean) =>
                          updateFormData('is_active', checked)
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Editor */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Nội dung bài viết <span className="text-red-500">*</span>
                </label>{' '}
                <CKEditorWithMedia
                  data={formData.content}
                  onChange={(content: string) =>
                    updateFormData('content', content)
                  }
                  placeholder="Nhập nội dung bài viết..."
                />
                {errors.content && (
                  <p className="text-red-500 text-sm mt-2">{errors.content}</p>
                )}
              </div>
            </div>
          )}

          {/* SEO Tab */}
          {activeTab === 'seo' && (
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Meta Title
                    </label>
                    <Input
                      type="text"
                      value={formData.meta_title}
                      onChange={(e) =>
                        updateFormData('meta_title', e.target.value)
                      }
                      placeholder="Tiêu đề SEO (tối đa 60 ký tự)"
                      maxLength={60}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {formData.meta_title.length}/60 ký tự
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Meta Description
                    </label>{' '}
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
                          {formData.meta_title ||
                            formData.title ||
                            'Tiêu đề bài viết'}
                        </h3>
                        <p className="text-green-600 text-sm">
                          vietnametickets.com/ve-may-bay/
                          {formData.slug || 'slug'}
                        </p>
                        <p className="text-gray-600 text-sm">
                          {formData.meta_description ||
                            formData.description ||
                            'Mô tả bài viết sẽ hiển thị ở đây...'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Phân loại bài viết
                  </h3>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Loại bài viết
                    </label>
                    <select
                      value={formData.article_type}
                      onChange={(e) =>
                        updateFormData(
                          'article_type',
                          e.target.value as ArticleType
                        )
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    >
                      <option value="international">Quốc tế</option>
                      <option value="domestic">Nội địa</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Loại chuyến bay
                    </label>
                    <select
                      value={formData.trip_type}
                      onChange={(e) =>
                        updateFormData('trip_type', e.target.value as TripType)
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    >
                      <option value="one-way">Một chiều</option>
                      <option value="round-trip">Khứ hồi</option>
                    </select>
                  </div>

                  {formData.article_type === 'international' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Châu lục
                      </label>
                      <select
                        value={formData.continent || ''}
                        onChange={(e) =>
                          updateFormData(
                            'continent',
                            e.target.value as Continent
                          )
                        }
                        className="w-full border border-gray-300 rounded-md px-3 py-2"
                      >
                        <option value="">Chọn châu lục</option>
                        <option value="asia">Châu Á</option>
                        <option value="europe">Châu Âu</option>
                        <option value="north_america">Bắc Mỹ</option>
                        <option value="south_america">Nam Mỹ</option>
                        <option value="africa">Châu Phi</option>
                        <option value="oceania">Châu Đại Dương</option>
                        <option value="antarctica">Nam Cực</option>
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quốc gia
                    </label>
                    <select
                      value={formData.country || ''}
                      onChange={(e) =>
                        updateFormData('country', e.target.value)
                      }
                      className="w-full border border-gray-300 rounded-md px-3 py-2"
                    >
                      <option value="">Chọn quốc gia</option>{' '}
                      {countries.map((country) => (
                        <option
                          key={String(country.documentId || country.id || '')}
                          value={String(country.documentId || country.id || '')}
                        >
                          {(country as CountryDocument).name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {formData.country && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tỉnh/Thành phố
                      </label>
                      <select
                        value={formData.province || ''}
                        onChange={(e) =>
                          updateFormData('province', e.target.value)
                        }
                        className="w-full border border-gray-300 rounded-md px-3 py-2"
                      >
                        <option value="">Chọn tỉnh/thành phố</option>{' '}
                        {filteredProvinces.map((province) => (
                          <option
                            key={String(
                              province.documentId || province.id || ''
                            )}
                            value={String(
                              province.documentId || province.id || ''
                            )}
                          >
                            {(province as ProvinceDocument).name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Chuyển hướng
                  </h3>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">
                      Bật chuyển hướng
                    </label>{' '}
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
            </div>
          )}

          {/* Custom CSS Tab */}
          {activeTab === 'css' && (
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Custom CSS
                  </label>                  <p className="text-sm text-gray-600 mb-4">
                    CSS tùy chỉnh sẽ được áp dụng chỉ cho bài viết này. Hãy cẩn
                    thận khi chỉnh sửa.
                  </p>
                  <TextArea
                    value={formData.custom_css || ''}
                    onChange={(e) => updateFormData('custom_css', e.target.value)}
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
          )}
        </div>
      </form>

      {/* Thumbnail Selection Modal */}
      <MediaSelectionModal
        isOpen={showThumbnailModal}
        onClose={() => setShowThumbnailModal(false)}
        onSelect={handleThumbnailSelect}
        mediaType="image"
        title="Chọn ảnh đại diện"
        allowUpload={true}
        allowSizeSelection={false}
        mode="selection"
      />
    </div>
  );
}
