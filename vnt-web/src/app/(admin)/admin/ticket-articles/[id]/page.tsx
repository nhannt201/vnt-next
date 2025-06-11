'use client';

// Force dynamic rendering for admin routes that use cookies/session
export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { toast } from 'react-hot-toast';
import {
  ArrowLeft,
  Edit,
  Globe,
  BarChart3,
  Settings,
  ExternalLink,
} from 'lucide-react';

import { TicketArticleDocument } from '@/types/ticket-article';
import {
  getTicketArticle,
  deleteTicketArticle,
} from '@/actions/ticket-articles';
import Button from '@/components/atoms/Button';
import Badge from '@/components/atoms/Badge';
import TicketArticleDeleteModal from '@/components/organisms/TicketArticleDeleteModal';
import CKEditorContentRenderer from '@/components/molecules/CKEditorContentRenderer';

export default function TicketArticleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [article, setArticle] = useState<TicketArticleDocument | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const articleId = params.id as string;

  // Load article data
  useEffect(() => {
    const loadArticle = async () => {
      try {
        setLoading(true);
        const response = await getTicketArticle(articleId, 'all'); // Lấy cả draft và published

        if (response.data) {
          setArticle(response.data);
        } else {
          toast.error('Không tìm thấy bài viết');
          router.push('/admin/ticket-articles');
        }
      } catch (error) {
        console.error('Error loading article:', error);
        toast.error('Không thể tải bài viết');
        router.push('/admin/ticket-articles');
      } finally {
        setLoading(false);
      }
    };

    if (articleId) {
      loadArticle();
    }
  }, [articleId, router]);
  // Handle delete
  const handleDelete = async () => {
    if (!article?.id) return;

    try {
      setDeleteLoading(true);
      const response = await deleteTicketArticle(
        String(article.documentId || article.id || '')
      );

      if (response.success) {
        toast.success('Xóa bài viết thành công');
        router.push('/admin/ticket-articles');
      } else {
        toast.error(response.error || 'Không thể xóa bài viết');
      }
    } catch (error) {
      console.error('Error deleting article:', error);
      toast.error('Không thể xóa bài viết');
    } finally {
      setDeleteLoading(false);
      setShowDeleteModal(false);
    }
  }; // Function to get status info based on status_display
  const getStatusInfo = (article: TicketArticleDocument) => {
    switch (article.status_display) {
      case 'published':
        return {
          badge: { variant: 'success', text: 'Đã xuất bản' },
          description: 'Hoạt động',
        };
      case 'published_with_draft':
        return {
          badge: { variant: 'warning', text: 'Có bản nháp mới' },
          description: 'Đã xuất bản nhưng có bản nháp mới hơn',
        };
      case 'draft_only':
        return {
          badge: { variant: 'secondary', text: 'Chỉ bản nháp' },
          description: 'Chưa xuất bản',
        };
      default:
        // Fallback to original logic
        return {
          badge: {
            variant: article.is_active ? 'success' : 'secondary',
            text: article.is_active ? 'Hoạt động' : 'Không hoạt động',
          },
          description: '',
        };
    }
  };

  // Utility functions
  const getArticleTypeLabel = (type: string) => {
    return type === 'international' ? 'Quốc tế' : 'Nội địa';
  };

  const getTripTypeLabel = (type: string) => {
    return type === 'round-trip' ? 'Khứ hồi' : 'Một chiều';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          <span className="text-gray-600">Đang tải bài viết...</span>
        </div>
      </div>
    );
  }

  if (!article) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              router.push(`/admin/ticket-articles`);
            }}
            className="inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Chi tiết bài viết
            </h1>
            <p className="text-gray-600 mt-1">
              ID: {String(article.documentId || article.id || '')} • Tạo ngày{' '}
              {formatDate(article.createdAt)}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={() => window.open(`/${article.slug}`, '_blank')}
            className="inline-flex items-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            Xem công khai
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              router.push(`/admin/ticket-articles/${article.documentId}/edit`)
            }
            className="inline-flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Chỉnh sửa
          </Button>{' '}
          <Button
            variant="danger"
            onClick={() => setShowDeleteModal(true)}
            className="inline-flex items-center gap-2"
          >
            <Settings className="w-4 h-4" />
            Xóa
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Article Content */}
        <div className="lg:col-span-2 space-y-6">
          {' '}
          {/* Basic Info */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  {article.title}
                </h2>
                <p className="text-gray-600">/{article.slug}</p>
              </div>
              {/* Badges */}
              <div className="flex flex-wrap gap-2">
                {(() => {
                  const statusInfo = getStatusInfo(article);
                  return (
                    <Badge
                      variant={
                        statusInfo.badge.variant as
                          | 'success'
                          | 'warning'
                          | 'secondary'
                          | 'danger'
                      }
                    >
                      {statusInfo.badge.text}
                    </Badge>
                  );
                })()}
                {article.is_featured && (
                  <Badge variant="primary">Nổi bật</Badge>
                )}
                <Badge variant="secondary">
                  {getArticleTypeLabel(article.article_type)}
                </Badge>
                <Badge variant="secondary">
                  {getTripTypeLabel(article.trip_type)}
                </Badge>
              </div>
            </div>
          </div>
          {/* Description */}
          {article.description && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Mô tả ngắn
              </h3>
              <CKEditorContentRenderer
                content={article.description}
                customCss={article.custom_css}
              />
            </div>
          )}
          {/* Thumbnail */}
          {article.thumbnail && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Ảnh đại diện
              </h3>
              <Image
                src={article.thumbnail.url}
                alt={article.title}
                width={400}
                height={300}
                className="w-full rounded-lg object-cover"
              />
            </div>
          )}
          {/* Content Preview */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Nội dung bài viết
            </h3>
            <CKEditorContentRenderer
              content={article.content}
              customCss={article.custom_css}
            />
          </div>
          {/* Custom CSS */}
          {article.custom_css && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Custom CSS
              </h3>
              <pre className="bg-gray-50 p-4 rounded text-sm overflow-x-auto">
                <code>{article.custom_css}</code>
              </pre>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Statistics */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Thống kê
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Lượt xem:</span>
                <span className="font-semibold">
                  {article.view_count.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Ngày tạo:</span>
                <span className="text-sm">{formatDate(article.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cập nhật:</span>
                <span className="text-sm">{formatDate(article.updatedAt)}</span>
              </div>{' '}
            </div>
          </div>

          {/* Location Info */}
          {(article.country || article.province) && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Vị trí
              </h3>
              <div className="space-y-2">
                {article.country && (
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Quốc gia:</span>
                    <span className="font-medium">
                      {typeof article.country === 'string'
                        ? article.country
                        : article.country.name}
                    </span>
                  </div>
                )}
                {article.province && (
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">Tỉnh/TP:</span>
                    <span className="font-medium">
                      {typeof article.province === 'string'
                        ? article.province
                        : article.province.name}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SEO Info */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              SEO & Meta
            </h3>
            <div className="space-y-3">
              {article.meta_title && (
                <div>
                  <span className="text-sm font-medium text-gray-700">
                    Meta Title:
                  </span>
                  <p className="text-sm text-gray-900 mt-1">
                    {article.meta_title}
                  </p>
                </div>
              )}
              {article.meta_description && (
                <div>
                  <span className="text-sm font-medium text-gray-700">
                    Meta Description:
                  </span>
                  <p className="text-sm text-gray-900 mt-1">
                    {article.meta_description}
                  </p>
                </div>
              )}
              {article.keywords && (
                <div>
                  <span className="text-sm font-medium text-gray-700">
                    Keywords:
                  </span>
                  <p className="text-sm text-gray-900 mt-1">
                    {article.keywords}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Redirect Settings */}
          {article.redirect_enabled && (
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Chuyển hướng
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">Loại:</span>
                  <Badge variant="secondary">
                    {article.redirect_mode === 'redirect_301'
                      ? '301 - Permanent'
                      : '302 - Temporary'}
                  </Badge>
                </div>
                {article.redirect_url && (
                  <div>
                    <span className="text-gray-600">URL:</span>
                    <a
                      href={article.redirect_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 text-sm block mt-1"
                    >
                      {article.redirect_url}
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Delete Modal */}
      <TicketArticleDeleteModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        article={article}
        loading={deleteLoading}
      />
    </div>
  );
}
