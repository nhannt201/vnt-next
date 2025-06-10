'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-hot-toast';

import { TicketArticleDocument } from '@/types/ticket-article';
import {
  getTicketArticles,
  deleteTicketArticle,
} from '@/actions/ticket-articles';
import AdminTicketArticlesTemplate from '@/components/templates/AdminTicketArticlesTemplate/AdminTicketArticlesTemplate';

interface SearchFilters {
  query: string;
  article_type?: 'international' | 'domestic';
  trip_type?: 'one-way' | 'round-trip';
  is_active?: boolean;
  is_featured?: boolean;
}

export default function TicketArticlesPage() {
  const [articles, setArticles] = useState<TicketArticleDocument[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
  });

  const pageSize = 20; // Load articles
  const loadArticles = useCallback(
    async (page: number = 1, searchFilters: SearchFilters = filters) => {
      try {
        setLoading(true);

        const params = {
          page,
          pageSize,
          ...(searchFilters.query && { search: searchFilters.query }),
          ...(searchFilters.article_type && {
            article_type: searchFilters.article_type,
          }),
          ...(searchFilters.trip_type && {
            trip_type: searchFilters.trip_type,
          }),
          ...(searchFilters.is_active !== undefined && {
            is_active: searchFilters.is_active.toString(),
          }),
          ...(searchFilters.is_featured !== undefined && {
            is_featured: searchFilters.is_featured.toString(),
          }),
          // Add populate parameters
          populate: ['thumbnail', 'country', 'province'],
        };

        const response = await getTicketArticles(params);

        if (response.data) {
          setArticles(response.data);
          setTotalCount(response.meta?.pagination?.total || 0);
          setCurrentPage(response.meta?.pagination?.page || 1);
        }
      } catch (error) {
        console.error('Error loading articles:', error);
        toast.error('Không thể tải danh sách bài viết');
      } finally {
        setLoading(false);
      }
    },
    [filters]
  );
  // Initial load
  useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  // Handle search
  const handleSearch = (query: string) => {
    const newFilters = { ...filters, query };
    setFilters(newFilters);
    setCurrentPage(1);
    loadArticles(1, newFilters);
  };
  // Handle filter change
  const handleFilter = (newFilters: unknown) => {
    const updatedFilters = {
      ...filters,
      ...(newFilters as Partial<SearchFilters>),
    };
    setFilters(updatedFilters);
    setCurrentPage(1);
    loadArticles(1, updatedFilters);
  };
  // Handle delete
  const handleDelete = async (articleId: string) => {
    try {
      setLoading(true);
      const response = await deleteTicketArticle(articleId);

      if (response.success) {
        toast.success('Xóa bài viết thành công');

        // Reload current page
        await loadArticles(currentPage, filters);

        // If current page is empty and not the first page, go to previous page
        if (articles.length === 1 && currentPage > 1) {
          const newPage = currentPage - 1;
          setCurrentPage(newPage);
          await loadArticles(newPage, filters);
        }
      } else {
        toast.error(response.error || 'Không thể xóa bài viết');
      }
    } catch (error) {
      console.error('Error deleting article:', error);
      toast.error('Không thể xóa bài viết');
    } finally {
      setLoading(false);
    }
  };

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    loadArticles(page, filters);
  };
  return (
    <AdminTicketArticlesTemplate
      articles={articles}
      totalCount={totalCount}
      currentPage={currentPage}
      pageSize={pageSize}
      onSearch={handleSearch}
      onFilter={handleFilter}
      onDelete={handleDelete}
      onPageChange={handlePageChange}
      loading={loading}
    />
  );
}
