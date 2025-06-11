'use client';

// Force dynamic rendering for admin routes that use cookies/session
export const dynamic = 'force-dynamic';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-hot-toast';

import { TicketArticleDocument } from '@/types/ticket-article';
import {
  getAllTicketArticles,
  deleteTicketArticle,
} from '@/actions/ticket-articles';
import AdminTicketArticlesTemplate from '@/components/templates/AdminTicketArticlesTemplate/AdminTicketArticlesTemplate';

interface SearchFilters {
  query: string;
  article_type?: 'international' | 'domestic';
  trip_type?: 'one-way' | 'round-trip';
  is_active?: boolean;
  is_featured?: boolean;
  status?: 'published' | 'published_with_draft' | 'draft_only' | 'all';
}

export default function TicketArticlesPage() {
  const [articles, setArticles] = useState<TicketArticleDocument[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [allArticles, setAllArticles] = useState<TicketArticleDocument[]>([]); // For statistics
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    status: 'all', // Mặc định hiển thị tất cả (cả draft và published)
  });

  const pageSize = 20; // Load articles
  const loadArticles = useCallback(
    async (page: number = 1, searchFilters: SearchFilters = filters) => {
      try {
        setLoading(true);

        // Load filtered articles for display
        const response = await getAllTicketArticles({
          page,
          pageSize,
          filters: {
            searchTerm: searchFilters.query || undefined,
            article_type: searchFilters.article_type,
            trip_type: searchFilters.trip_type,
            is_active: searchFilters.is_active,
            is_featured: searchFilters.is_featured,
            status: searchFilters.status || 'all',
          },
        });

        // Load all articles for statistics (no filters except basic ones)
        const statsResponse = await getAllTicketArticles({
          page: 1,
          pageSize: 1000, // Large number to get all
          filters: {
            // Only basic filters, no search/status filters for stats
            article_type: searchFilters.article_type,
            trip_type: searchFilters.trip_type,
            is_featured: searchFilters.is_featured,
            status: 'all', // Always get all for stats
          },
        });

        if (response.data) {
          setArticles(response.data);
          setTotalCount(response.meta?.pagination?.total || 0);
          setCurrentPage(response.meta?.pagination?.page || 1);
        }

        if (statsResponse.data) {
          setAllArticles(statsResponse.data);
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
      allArticles={allArticles}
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
