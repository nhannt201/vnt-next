'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Search,
  Filter,
  Edit,
  Eye,
  Trash2,
  Clock,
} from 'lucide-react';

import { TicketArticleDocument } from '@/types/ticket-article';
import Button from '@/components/atoms/Button';
import Input from '@/components/atoms/Input';
import Badge from '@/components/atoms/Badge';
import { formatDate } from '@/utils/dateUtils';
import TicketArticleDeleteModal from '@/components/organisms/TicketArticleDeleteModal';

interface AdminTicketArticlesTemplateProps {
  articles: TicketArticleDocument[];
  allArticles?: TicketArticleDocument[]; // For statistics calculation
  totalCount: number;
  currentPage: number;
  pageSize: number;
  onSearch: (query: string) => void;
  onFilter: (filters: unknown) => void;
  onDelete: (articleId: string) => void;
  onPageChange: (page: number) => void;
  loading?: boolean;
}

export default function AdminTicketArticlesTemplate({
  articles,
  allArticles = [],
  totalCount,
  currentPage,
  pageSize,
  onSearch,
  onFilter,
  onDelete,
  onPageChange,
  loading = false,
}: AdminTicketArticlesTemplateProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    article: TicketArticleDocument | null;
  }>({
    isOpen: false,
    article: null,
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    onSearch(query);
  };

  const handleDeleteClick = (article: TicketArticleDocument) => {
    setDeleteModal({
      isOpen: true,
      article,
    });
  };
  const handleDeleteConfirm = () => {
    if (deleteModal.article?.id) {
      onDelete(
        String(deleteModal.article.documentId || deleteModal.article.id || '')
      );
      setDeleteModal({ isOpen: false, article: null });
    }
  };  // Function to get status info based on status_display
  const getStatusInfo = (article: TicketArticleDocument) => {
    switch (article.status_display) {
      case 'published':
        return {
          badge: { variant: 'success', text: 'Đã xuất bản' },
          description: 'Hoạt động'
        };
      case 'published_with_draft':
        return {
          badge: { variant: 'warning', text: 'Có bản nháp mới' },
          description: 'Đã xuất bản nhưng có bản nháp mới hơn'
        };
      case 'draft_only':
        return {
          badge: { variant: 'secondary', text: 'Chỉ bản nháp' },
          description: 'Chưa xuất bản'
        };
      default:
        // Fallback to original logic
        return {
          badge: { 
            variant: article.is_active ? 'success' : 'secondary', 
            text: article.is_active ? 'Hoạt động' : 'Tạm dừng' 
          },
          description: ''
        };
    }
  };

  const getArticleTypeLabel = (type: string) => {
    return type === 'international' ? 'Quốc tế' : 'Nội địa';
  };

  const getTripTypeLabel = (type: string) => {
    return type === 'round-trip' ? 'Khứ hồi' : 'Một chiều';
  };  const totalPages = Math.ceil(totalCount / pageSize);  // Calculate statistics based on status_display from allArticles (unfiltered)
  const statsArticles = allArticles.length > 0 ? allArticles : articles;
  const totalPublished = statsArticles.filter((article) => 
    article.status_display === 'published'
  ).length;
  const totalDraftOnly = statsArticles.filter((article) => 
    article.status_display === 'draft_only'
  ).length;
  const totalWithDraft = statsArticles.filter((article) => 
    article.status_display === 'published_with_draft'
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Quản lý bài viết vé máy bay
          </h1>
          <p className="text-gray-600 mt-1">
            Quản lý các bài viết hướng dẫn và thông tin về vé máy bay
          </p>{' '}
        </div>
        <Link href="/admin/ticket-articles/new">
          <Button className="inline-flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Tạo bài viết mới
          </Button>
        </Link>
      </div>

      {/* Statistics Bar */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">            <div className="text-sm text-gray-600">
              Tổng cộng:{' '}
              <span className="font-semibold text-gray-900">{statsArticles.length}</span>{' '}
              bài viết
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">
                Đã xuất bản:{' '}
                <span className="font-semibold text-green-600">
                  {totalPublished}
                </span>
              </span>
            </div>            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
              <span className="text-sm text-gray-600">
                Chỉ bản nháp:{' '}
                <span className="font-semibold text-gray-600">
                  {totalDraftOnly}
                </span>
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-gray-600">
                Có bản nháp mới:{' '}
                <span className="font-semibold text-orange-600">
                  {totalWithDraft}
                </span>
              </span>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            Trang {currentPage} / {totalPages}
          </div>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Tìm kiếm theo tiêu đề, slug, hoặc keywords..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex items-center gap-2"
          >
            <Filter className="w-4 h-4" />
            Bộ lọc
          </Button>
        </div>{' '}        {/* Filter Panel */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Trạng thái xuất bản
                </label>                <select
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  onChange={(e) =>
                    onFilter({ status: e.target.value || 'all' })
                  }
                >
                  <option value="all">Tất cả</option>
                  <option value="published">Đã xuất bản</option>
                  <option value="published_with_draft">Có bản nháp mới</option>
                  <option value="draft_only">Chỉ bản nháp</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Loại bài viết
                </label>
                <select
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  onChange={(e) =>
                    onFilter({ article_type: e.target.value || undefined })
                  }
                >
                  <option value="">Tất cả</option>
                  <option value="international">Quốc tế</option>
                  <option value="domestic">Nội địa</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Loại chuyến bay
                </label>
                <select
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  onChange={(e) =>
                    onFilter({ trip_type: e.target.value || undefined })
                  }
                >
                  <option value="">Tất cả</option>
                  <option value="one-way">Một chiều</option>
                  <option value="round-trip">Khứ hồi</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nổi bật
                </label>
                <select
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  onChange={(e) =>
                    onFilter({
                      is_featured:
                        e.target.value === ''
                          ? undefined
                          : e.target.value === 'featured',
                    })
                  }
                >
                  <option value="">Tất cả</option>
                  <option value="featured">Nổi bật</option>
                  <option value="normal">Bình thường</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Articles Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            {' '}
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Bài viết
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Loại
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái xuất bản
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lượt xem
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cập nhật gần nhất
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    <div className="inline-flex items-center gap-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                      Đang tải...
                    </div>
                  </td>
                </tr>
              ) : articles.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    Không có bài viết nào
                  </td>
                </tr>
              ) : (
                articles.map((article) => (
                  <tr
                    key={String(article.documentId || article.id || '')}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-start space-x-3">
                        {article.thumbnail && (
                          <img
                            src={article.thumbnail.url}
                            alt={article.title}
                            className="w-16 h-12 object-cover rounded"
                          />
                        )}{' '}                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {article.title}
                            </p>
                          </div>
                          <p className="text-sm text-gray-500 truncate">
                            /{article.slug}
                          </p>
                          {article.is_featured && (
                            <Badge variant="primary" size="sm" className="mt-1">
                              Nổi bật
                            </Badge>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <Badge variant="secondary" size="sm">
                          {getArticleTypeLabel(article.article_type)}
                        </Badge>
                        <div className="text-xs text-gray-500">
                          {getTripTypeLabel(article.trip_type)}
                        </div>
                      </div>
                    </td>{' '}                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        {/* Publication Status - với logic cải tiến */}                        {(() => {
                          const statusInfo = getStatusInfo(article);
                          return (
                            <>
                              <Badge
                                variant={statusInfo.badge.variant as 'success' | 'warning' | 'secondary' | 'danger'}
                                size="sm"
                              >
                                {statusInfo.badge.text}
                              </Badge>
                              <div className={`text-xs ${
                                statusInfo.badge.variant === 'success' ? 'text-green-600' :
                                statusInfo.badge.variant === 'warning' ? 'text-orange-600' :
                                statusInfo.badge.variant === 'danger' ? 'text-red-600' :
                                'text-gray-600'
                              }`}>
                                {statusInfo.description}
                              </div>
                            </>
                          );
                        })()}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {article.view_count.toLocaleString()}
                    </td>{' '}
                    <td className="px-6 py-4 text-sm text-gray-500">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{formatDate(article.updatedAt)}</span>
                        </div>
                        <div className="text-xs text-gray-400">
                          Tạo: {formatDate(article.createdAt)}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center space-x-2">
                        {' '}
                        <Link
                          href={`/admin/ticket-articles/${article.documentId}`}
                          className="text-blue-600 hover:text-blue-800 p-1"
                          title="Xem chi tiết"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/admin/ticket-articles/${article.documentId}/edit`}
                          className="text-yellow-600 hover:text-yellow-800 p-1"
                          title="Chỉnh sửa"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDeleteClick(article)}
                          className="text-red-600 hover:text-red-800 p-1"
                          title="Xóa"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-white px-6 py-3 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Hiển thị {(currentPage - 1) * pageSize + 1} đến{' '}
                {Math.min(currentPage * pageSize, totalCount)} của {totalCount}{' '}
                bài viết
              </div>
              <div className="flex items-center space-x-2">
                {' '}
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => onPageChange(currentPage - 1)}
                >
                  Trước
                </Button>
                <div className="flex items-center space-x-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const page = i + 1;
                    return (
                      <Button
                        key={page}
                        variant={currentPage === page ? 'primary' : 'outline'}
                        size="sm"
                        onClick={() => onPageChange(page)}
                      >
                        {page}
                      </Button>
                    );
                  })}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => onPageChange(currentPage + 1)}
                >
                  Sau
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Delete Modal */}
      <TicketArticleDeleteModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, article: null })}
        onConfirm={handleDeleteConfirm}
        article={deleteModal.article}
      />
    </div>
  );
}
