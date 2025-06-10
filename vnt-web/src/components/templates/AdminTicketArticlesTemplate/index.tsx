'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import debounce from 'lodash/debounce';
import TicketArticlesTable from './TicketArticlesTable';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import { TicketArticleDocument } from '@/types/ticket-article';
import { CONTINENTS } from '@/constants/continents';
import { Search } from 'lucide-react';
import TicketArticleDeleteModal from '@/components/organisms/TicketArticleDeleteModal/TicketArticleDeleteModal';

interface AdminTicketArticlesTemplateProps {
  initialArticles: TicketArticleDocument[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  initialSearchTerm?: string;
  initialArticleType?: string;
  initialContinent?: string;
  initialCountry?: string;
  initialStatus?: string;
  initialFeatured?: string;
  countries: Array<{
    documentId: string;
    name: string;
    code: string;
    continent?: string;
  }>;
  onDeleteArticle: (documentId: string) => Promise<void>;
  onPageChange: (
    page: number,
    search?: string,
    articleType?: string,
    continent?: string,
    country?: string,
    status?: string,
    featured?: string
  ) => Promise<void>;
}

const AdminTicketArticlesTemplate: React.FC<
  AdminTicketArticlesTemplateProps
> = ({
  initialArticles = [],
  totalCount,
  currentPage,
  totalPages,
  initialSearchTerm = '',
  initialArticleType = '',
  initialContinent = '',
  initialCountry = '',
  initialStatus = '',
  initialFeatured = '',
  countries = [],
  onDeleteArticle,
  onPageChange,
}) => {
  const router = useRouter();
  const [articles, setArticles] =
    useState<TicketArticleDocument[]>(initialArticles);
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [selectedArticleType, setSelectedArticleType] =
    useState(initialArticleType);
  const [selectedContinent, setSelectedContinent] = useState(initialContinent);
  const [selectedCountry, setSelectedCountry] = useState(initialCountry);
  const [selectedStatus, setSelectedStatus] = useState(initialStatus);
  const [selectedFeatured, setSelectedFeatured] = useState(initialFeatured);
  const [isLoading, setIsLoading] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [articleToDelete, setArticleToDelete] =
    useState<TicketArticleDocument | null>(null);
  // Filter countries based on selected continent
  const filteredCountries = useMemo(() => {
    if (!selectedContinent) return countries;
    return countries.filter(
      (country) => country.continent === selectedContinent
    );
  }, [countries, selectedContinent]);

  // Handle page change with filters
  const handlePageChange = async (
    page: number,
    search?: string,
    articleType?: string,
    continent?: string,
    country?: string,
    status?: string,
    featured?: string
  ) => {
    setIsLoading(true);
    try {
      await onPageChange(
        page,
        search ?? searchTerm,
        articleType ?? selectedArticleType,
        continent ?? selectedContinent,
        country ?? selectedCountry,
        status ?? selectedStatus,
        featured ?? selectedFeatured
      );
    } catch (error) {
      console.error('Error changing page:', error);
      toast.error('Có lỗi xảy ra khi tải dữ liệu');
    } finally {
      setIsLoading(false);
    }
  };

  // Debounced search function
  const debouncedSearch = useMemo(
    () =>
      debounce((term: string) => {
        handlePageChange(1, term);
      }, 500),
    [handlePageChange]
  );

  // Handle search input change
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    debouncedSearch(value);
  };
  // Handle filter changes
  const handleArticleTypeChange = (value: string) => {
    setSelectedArticleType(value);
    handlePageChange(1, searchTerm, value);
  };

  const handleCountryChange = (value: string) => {
    setSelectedCountry(value);
    handlePageChange(
      1,
      searchTerm,
      selectedArticleType,
      selectedContinent,
      value
    );
  };

  const handleStatusChange = (value: string) => {
    setSelectedStatus(value);
    handlePageChange(
      1,
      searchTerm,
      selectedArticleType,
      selectedContinent,
      selectedCountry,
      value
    );
  };

  const handleFeaturedChange = (value: string) => {
    setSelectedFeatured(value);
    handlePageChange(
      1,
      searchTerm,
      selectedArticleType,
      selectedContinent,
      selectedCountry,
      selectedStatus,
      value
    );
  };

  // Handle delete article
  const handleDeleteClick = (article: TicketArticleDocument) => {
    setArticleToDelete(article);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!articleToDelete) return;

    try {
      await onDeleteArticle(articleToDelete.documentId);
      setArticles((prev) =>
        prev.filter(
          (article) => article.documentId !== articleToDelete.documentId
        )
      );
      toast.success('Xóa bài viết thành công');
      setDeleteModalOpen(false);
      setArticleToDelete(null);
    } catch (error) {
      console.error('Error deleting article:', error);
      toast.error('Có lỗi xảy ra khi xóa bài viết');
    }
  };

  // Handle create new article
  const handleCreateClick = () => {
    router.push('/admin/ticket-articles/new');
  };

  // Handle edit article
  const handleEditClick = (article: TicketArticleDocument) => {
    router.push(`/admin/ticket-articles/${article.documentId}/edit`);
  };

  // Handle view article
  const handleViewClick = (article: TicketArticleDocument) => {
    window.open(`/chi-tiet-ve-may-bay/${article.slug}`, '_blank');
  };

  // Update articles when initialArticles changes
  useEffect(() => {
    setArticles(initialArticles);
  }, [initialArticles]);
  return (
    <div className="space-y-6">
      {/* Header */}
      <AdminPageHeader
        title="Quản lý bài viết vé máy bay"
        subtitle="Tạo và quản lý các bài viết chi tiết về vé máy bay"
        primaryAction={{
          label: 'Tạo bài viết mới',
          onClick: handleCreateClick,
        }}
      />

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Tìm kiếm theo tiêu đề, mô tả, keywords..."
                value={searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Article Type Filter */}
          <div>
            <Select
              value={selectedArticleType}
              onChange={(e) => handleArticleTypeChange(e.target.value)}
              options={[
                { value: '', label: 'Tất cả loại vé' },
                { value: 'international', label: 'Vé quốc tế' },
                { value: 'domestic', label: 'Vé nội địa' },
              ]}
            />
          </div>

          {/* Continent Filter */}
          <div>
            <Select
              value={selectedContinent}
              onChange={(e) => {
                const value = e.target.value;
                setSelectedContinent(value);
                setSelectedCountry(''); // Reset country when continent changes
                handlePageChange(1, searchTerm, selectedArticleType, value, '');
              }}
              options={[
                { value: '', label: 'Tất cả châu lục' },
                ...CONTINENTS.map((continent) => ({
                  value: continent.value,
                  label: continent.label,
                })),
              ]}
            />
          </div>

          {/* Country Filter */}
          <div>
            <Select
              value={selectedCountry}
              onChange={(e) => handleCountryChange(e.target.value)}
              options={[
                { value: '', label: 'Tất cả quốc gia' },
                ...filteredCountries.map((country) => ({
                  value: country.documentId,
                  label: country.name,
                })),
              ]}
              disabled={!selectedContinent}
            />
          </div>
        </div>

        {/* Second row of filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {/* Status Filter */}
          <div>
            <Select
              value={selectedStatus}
              onChange={(e) => handleStatusChange(e.target.value)}
              options={[
                { value: '', label: 'Tất cả trạng thái' },
                { value: 'active', label: 'Đang hoạt động' },
                { value: 'inactive', label: 'Không hoạt động' },
              ]}
            />
          </div>

          {/* Featured Filter */}
          <div>
            <Select
              value={selectedFeatured}
              onChange={(e) => handleFeaturedChange(e.target.value)}
              options={[
                { value: '', label: 'Tất cả bài viết' },
                { value: 'featured', label: 'Bài viết nổi bật' },
                { value: 'normal', label: 'Bài viết thường' },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Articles Table */}
      <TicketArticlesTable
        articles={articles}
        totalCount={totalCount}
        currentPage={currentPage}
        totalPages={totalPages}
        isLoading={isLoading}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
        onView={handleViewClick}
        onPageChange={(page) => handlePageChange(page)}
      />

      {/* Delete Modal */}
      <TicketArticleDeleteModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setArticleToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        article={articleToDelete}
      />
    </div>
  );
};

export default AdminTicketArticlesTemplate;
