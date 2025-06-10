'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import debounce from 'lodash/debounce';
import CountriesTable from './CountriesTable';
import CountryFormModal from './CountryFormModal';
import CountryDeleteModal from './CountryDeleteModal';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import {
  Country,
  CreateCountryDto,
  UpdateCountryDto,
} from '@/types/countryTemplate';
import { CONTINENTS } from '@/constants/continents';

interface AdminCountriesTemplateProps {
  initialCountries: Country[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  initialSearchTerm?: string;
  initialContinent?: string;
  initialStatus?: string;
  onCreateCountry: (data: CreateCountryDto) => Promise<Country>;
  onUpdateCountry: (id: string, data: UpdateCountryDto) => Promise<Country>;
  onDeleteCountry: (id: string) => Promise<void>;
  onPageChange: (
    page: number,
    search?: string,
    continent?: string,
    status?: string
  ) => Promise<void>;
}

const AdminCountriesTemplate: React.FC<AdminCountriesTemplateProps> = ({
  initialCountries,
  totalCount,
  currentPage,
  totalPages,
  initialSearchTerm = '',
  initialContinent = '',
  initialStatus = '',
  onCreateCountry,
  onUpdateCountry,
  onDeleteCountry,
  onPageChange,
}) => {
  const router = useRouter();
  // State management - khởi tạo từ URL params
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [selectedContinent, setSelectedContinent] = useState(initialContinent);
  const [selectedStatus, setSelectedStatus] = useState(initialStatus);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  // Debounced filter change handler với loading state
  const debouncedFiltersChange = useMemo(
    () =>
      debounce((searchValue: string, continent: string, status: string) => {
        setIsSearching(true);
        const params = new URLSearchParams();
        params.set('page', '1'); // Reset to page 1 when filters change
        if (searchValue) params.set('search', searchValue);
        if (continent) params.set('continent', continent);
        if (status) params.set('status', status);

        router.push(`/admin/countries?${params.toString()}`);
      }, 500),
    [router]
  );

  // Effect để trigger debounced search khi filters change
  useEffect(() => {
    // Skip the initial render to avoid triggering on component mount
    if (
      searchTerm === initialSearchTerm &&
      selectedContinent === initialContinent &&
      selectedStatus === initialStatus
    ) {
      setIsSearching(false);
      return;
    }

    debouncedFiltersChange(searchTerm, selectedContinent, selectedStatus);

    return () => {
      debouncedFiltersChange.cancel();
    };
  }, [
    searchTerm,
    selectedContinent,
    selectedStatus,
    debouncedFiltersChange,
    initialSearchTerm,
    initialContinent,
    initialStatus,
  ]);
  // Reset searching state when page loads new data
  useEffect(() => {
    setIsSearching(false);
  }, [initialCountries]);
  // Handle page change
  const handlePageChange = async (page: number) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', page.toString());
      if (searchTerm) params.set('search', searchTerm);
      if (selectedContinent) params.set('continent', selectedContinent);
      if (selectedStatus) params.set('status', selectedStatus);

      router.push(`/admin/countries?${params.toString()}`);
    } catch (error) {
      console.error('Error changing page:', error);
    } finally {
      setIsLoading(false);
    }
  }; // Handle create country
  const handleCreateCountry = async (
    data: CreateCountryDto | UpdateCountryDto
  ) => {
    setIsLoading(true);

    // First step: Create the country
    let createSuccessful = false;
    try {
      await onCreateCountry(data as CreateCountryDto);
      createSuccessful = true;
      toast.success('Thêm quốc gia thành công!');
      setIsCreateModalOpen(false);
    } catch (error) {
      console.error('Error creating country:', error);
      toast.error('Có lỗi xảy ra khi thêm quốc gia');
      setIsLoading(false);
      return; // Exit early if creation failed
    }

    // Second step: Only refresh the page if creation was successful
    if (createSuccessful) {
      try {
        await onPageChange(
          currentPage,
          searchTerm,
          selectedContinent,
          selectedStatus
        );
      } catch (error) {
        console.error('Error refreshing page after creation:', error);
        // Don't show error toast here since creation was successful
      } finally {
        setIsLoading(false);
      }
    }
  }; // Handle update country
  const handleUpdateCountry = async (
    data: CreateCountryDto | UpdateCountryDto
  ) => {
    if (!selectedCountry) return;

    setIsLoading(true);

    // First step: Update the country
    let updateSuccessful = false;
    try {
      await onUpdateCountry(selectedCountry.id, data as UpdateCountryDto);
      updateSuccessful = true;
      toast.success('Cập nhật quốc gia thành công!');
      setIsEditModalOpen(false);
      setSelectedCountry(null);
    } catch (error) {
      console.error('Error updating country:', error);
      toast.error('Có lỗi xảy ra khi cập nhật quốc gia');
      setIsLoading(false);
      return; // Exit early if update failed
    }

    // Second step: Only refresh the page if update was successful
    if (updateSuccessful) {
      try {
        await onPageChange(
          currentPage,
          searchTerm,
          selectedContinent,
          selectedStatus
        );
      } catch (error) {
        console.error('Error refreshing page after update:', error);
        // Don't show error toast here since update was successful
      } finally {
        setIsLoading(false);
      }
    }
  }; // Handle delete country
  const handleDeleteCountry = async () => {
    if (!selectedCountry) return;

    setIsLoading(true);

    // First step: Delete the country
    let deleteSuccessful = false;
    try {
      await onDeleteCountry(selectedCountry.id);
      deleteSuccessful = true;
      toast.success('Xóa quốc gia thành công!');
      setIsDeleteModalOpen(false);
      setSelectedCountry(null);
    } catch (error) {
      console.error('Error deleting country:', error);
      toast.error('Có lỗi xảy ra khi xóa quốc gia');
      setIsLoading(false);
      return; // Exit early if deletion failed
    }

    // Second step: Only refresh the page if deletion was successful
    if (deleteSuccessful) {
      try {
        await onPageChange(
          currentPage,
          searchTerm,
          selectedContinent,
          selectedStatus
        );
      } catch (error) {
        console.error('Error refreshing page after deletion:', error);
        // Don't show error toast here since deletion was successful
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Modal handlers
  const openCreateModal = () => {
    setSelectedCountry(null);
    setIsCreateModalOpen(true);
  };

  const openEditModal = (country: Country) => {
    setSelectedCountry(country);
    setIsEditModalOpen(true);
  };

  const openDeleteModal = (country: Country) => {
    setSelectedCountry(country);
    setIsDeleteModalOpen(true);
  };

  const closeModals = () => {
    setIsCreateModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedCountry(null);
  };

  // Filter options
  const continentOptions = [
    { value: '', label: 'Tất cả châu lục' },
    ...CONTINENTS,
  ];

  const statusOptions = [
    { value: '', label: 'Tất cả trạng thái' },
    { value: 'active', label: 'Hoạt động' },
    { value: 'inactive', label: 'Không hoạt động' },
  ];
  return (
    <>
      <AdminPageHeader
        title="Quản lý quốc gia"
        subtitle={`Tổng cộng ${totalCount} quốc gia`}
        primaryAction={{
          label: 'Thêm quốc gia',
          onClick: openCreateModal,
        }}
      >
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mx-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Input
                placeholder="Tìm kiếm theo tên hoặc mã quốc gia..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
              {isSearching && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                </div>
              )}
            </div>{' '}
            <Select
              value={selectedContinent}
              onChange={(e) => setSelectedContinent(e.target.value)}
              options={continentOptions}
              disabled={isSearching}
            />
            <Select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              options={statusOptions}
              disabled={isSearching}
            />
          </div>
          {isSearching && (
            <div className="mt-4 text-sm text-blue-600 flex items-center">
              <div className="animate-spin h-3 w-3 border-2 border-blue-500 border-t-transparent rounded-full mr-2"></div>
              Đang tìm kiếm...
            </div>
          )}
        </div>

        {/* Countries Table */}
        <div className="px-6">
          <CountriesTable
            countries={initialCountries}
            totalPages={totalPages}
            currentPage={currentPage}
            totalCount={totalCount}
            isLoading={isLoading}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
            onPageChange={handlePageChange}
          />
        </div>

        {/* Create Country Modal */}
        <CountryFormModal
          isOpen={isCreateModalOpen}
          onClose={closeModals}
          onSubmit={handleCreateCountry}
          isLoading={isLoading}
        />

        {/* Edit Country Modal */}
        <CountryFormModal
          isOpen={isEditModalOpen}
          onClose={closeModals}
          onSubmit={handleUpdateCountry}
          country={selectedCountry}
          isLoading={isLoading}
        />

        {/* Delete Country Modal */}
        <CountryDeleteModal
          isOpen={isDeleteModalOpen}
          onClose={closeModals}
          onConfirm={handleDeleteCountry}
          country={selectedCountry}
          isLoading={isLoading}
        />
      </AdminPageHeader>
    </>
  );
};

export default AdminCountriesTemplate;
