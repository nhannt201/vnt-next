'use client';

import React from 'react';
import Image from 'next/image';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import {
  Eye,
  Edit,
  Trash2,
  ExternalLink,
  Star,
  Globe,
  MapPin,
  Calendar,
  User,
  MoreHorizontal,
} from 'lucide-react';
import Button from '@/components/atoms/Button';
import Badge from '@/components/atoms/Badge';
import Pagination from '@/components/molecules/Pagination';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/atoms/DropdownMenu';
import { TicketArticleDocument } from '@/types/ticket-article';
import { CONTINENTS } from '@/constants/continents';

interface TicketArticlesTableProps {
  articles: TicketArticleDocument[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  isLoading?: boolean;
  onEdit: (article: TicketArticleDocument) => void;
  onDelete: (article: TicketArticleDocument) => void;
  onView: (article: TicketArticleDocument) => void;
  onPageChange: (page: number) => void;
}

const TicketArticlesTable: React.FC<TicketArticlesTableProps> = ({
  articles = [],
  totalCount,
  currentPage,
  totalPages,
  isLoading = false,
  onEdit,
  onDelete,
  onView,
  onPageChange,
}) => {
  // Function to get status info based on status_display
  const getStatusInfo = (article: TicketArticleDocument) => {
    switch (article.status_display) {
      case 'published':
        return {
          badge: { variant: 'success', text: 'Đã xuất bản' },
          description: 'Đã được xuất bản',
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
            text: article.is_active ? 'Hoạt động' : 'Tạm dừng',
          },
          description: '',
        };
    }
  };

  const getArticleTypeLabel = (type: string) => {
    switch (type) {
      case 'international':
        return 'Quốc tế';
      case 'domestic':
        return 'Nội địa';
      default:
        return type;
    }
  };
  const getArticleTypeColor = (
    type: string
  ): 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' => {
    switch (type) {
      case 'international':
        return 'primary';
      case 'domestic':
        return 'success';
      default:
        return 'secondary';
    }
  };

  const getContinentLabel = (continent?: string) => {
    if (!continent) return '-';
    const continentData = CONTINENTS.find((c) => c.value === continent);
    return continentData?.label || continent;
  };

  const getTripTypeLabel = (tripType: string) => {
    switch (tripType) {
      case 'one-way':
        return 'Một chiều';
      case 'round-trip':
        return 'Khứ hồi';
      default:
        return tripType;
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'dd/MM/yyyy HH:mm', { locale: vi });
    } catch {
      return '-';
    }
  };
  const truncateText = (text: string, maxLength: number = 100) => {
    if (!text) return '';

    // Strip HTML tags if text contains HTML
    let cleanText = text;
    if (text.includes('<') && text.includes('>')) {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = text;
      cleanText = tempDiv.textContent || tempDiv.innerText || '';
    }

    if (cleanText.length <= maxLength) return cleanText;
    return cleanText.substring(0, maxLength) + '...';
  };

  if (isLoading) {
    return (
      <div className="p-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-2 text-gray-600">Đang tải dữ liệu...</p>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="p-8 text-center">
        <Globe className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Không có bài viết nào
        </h3>
        <p className="text-gray-600">
          Chưa có bài viết nào được tạo. Hãy tạo bài viết đầu tiên.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      {/* Table Header */}
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">
            Danh sách bài viết ({totalCount})
          </h3>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Bài viết
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Loại vé
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Địa điểm
              </th>{' '}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trạng thái xuất bản
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trạng thái hoạt động
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Cập nhật
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Lượt xem
              </th>
              <th className="relative px-6 py-3">
                <span className="sr-only">Hành động</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {articles.map((article) => (
              <tr key={article.documentId} className="hover:bg-gray-50">
                {/* Article Info */}
                <td className="px-6 py-4">
                  <div className="flex items-start space-x-3">
                    {/* Thumbnail */}
                    <div className="flex-shrink-0">
                      {article.thumbnail?.url ? (
                        <div className="relative w-16 h-12 rounded-lg overflow-hidden">
                          <Image
                            src={article.thumbnail.url}
                            alt={
                              article.thumbnail.alternativeText || article.title
                            }
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-16 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Globe className="w-6 h-6 text-gray-400" />
                        </div>
                      )}
                    </div>

                    {/* Article Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="text-sm font-medium text-gray-900 truncate">
                          {article.title}
                        </h4>
                        {article.is_featured && (
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        )}
                      </div>

                      <p className="text-xs text-gray-500 mb-1">
                        /{article.slug}
                      </p>

                      {article.description && (
                        <p className="text-xs text-gray-600">
                          {truncateText(article.description, 80)}
                        </p>
                      )}

                      {article.keywords && (
                        <div className="mt-1">
                          <div className="flex flex-wrap gap-1">
                            {article.keywords
                              .split(',')
                              .slice(0, 3)
                              .map((keyword, index) => (
                                <span
                                  key={index}
                                  className="inline-block px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded"
                                >
                                  {keyword.trim()}
                                </span>
                              ))}
                            {article.keywords.split(',').length > 3 && (
                              <span className="text-xs text-gray-500">
                                +{article.keywords.split(',').length - 3} khác
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                {/* Article Type */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="space-y-1">
                    {' '}
                    <Badge
                      variant={getArticleTypeColor(article.article_type)}
                      size="sm"
                    >
                      {getArticleTypeLabel(article.article_type)}
                    </Badge>
                    <div className="text-xs text-gray-500">
                      {getTripTypeLabel(article.trip_type)}
                    </div>
                  </div>
                </td>
                {/* Location */}
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 space-y-1">
                    {article.continent && (
                      <div className="flex items-center text-xs text-gray-600">
                        <Globe className="w-3 h-3 mr-1" />
                        {getContinentLabel(article.continent)}
                      </div>
                    )}

                    {typeof article.country === 'object' &&
                      article.country?.name && (
                        <div className="flex items-center text-xs text-gray-700">
                          <MapPin className="w-3 h-3 mr-1" />
                          {article.country.name}
                        </div>
                      )}

                    {typeof article.province === 'object' &&
                      article.province?.name && (
                        <div className="text-xs text-gray-600 ml-4">
                          • {article.province.name}
                        </div>
                      )}
                  </div>
                </td>{' '}
                {/* Publication Status */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="space-y-2">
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
                          size="sm"
                        >
                          {statusInfo.badge.text}
                        </Badge>
                      );
                    })()}

                    {article.redirect_enabled && (
                      <Badge variant="warning" size="sm">
                        Chuyển hướng
                      </Badge>
                    )}

                    {article.show_table_of_contents && (
                      <div className="text-xs text-gray-500">📋 Mục lục</div>
                    )}
                  </div>
                </td>
                {/* Active Status */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge
                    variant={article.is_active ? 'success' : 'secondary'}
                    size="sm"
                  >
                    {article.is_active ? 'Hoạt động' : 'Không hoạt động'}
                  </Badge>
                </td>
                {/* Updated Date */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    <div className="flex items-center text-xs text-gray-600">
                      <Calendar className="w-3 h-3 mr-1" />
                      {formatDate(article.updatedAt)}
                    </div>
                    <div className="flex items-center text-xs text-gray-500 mt-1">
                      <User className="w-3 h-3 mr-1" />
                      Tạo: {formatDate(article.createdAt)}
                    </div>
                  </div>
                </td>
                {/* View Count */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    <div className="flex items-center">
                      <Eye className="w-4 h-4 mr-1 text-gray-400" />
                      {article.view_count?.toLocaleString() || 0}
                    </div>
                  </div>
                </td>
                {/* Actions */}
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onView(article)}>
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Xem trước
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onEdit(article)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Chỉnh sửa
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => onDelete(article)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Xóa
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
};

export default TicketArticlesTable;
