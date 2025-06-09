'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { debounce } from 'lodash';
import ProvincesTable from './ProvincesTable';
import ProvinceFormModal from './ProvinceFormModal';
import ProvinceDeleteModal from './ProvinceDeleteModal';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import {
  Province,
  CreateProvinceDto,
  UpdateProvinceDto,
} from '@/types/provinceTemplate';
import { CONTINENTS, ContinentValue } from '@/constants/continents';
import { getCountriesByContinent } from '@/utils/continentCountryMapping';
import { Search } from 'lucide-react';

interface AdminProvincesTemplateProps {
  initialProvinces: Province[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  initialSearchTerm?: string;
  initialCountry?: string;
  initialContinent?: string;
  initialStatus?: string;
  countries: Array<{ id: string; name: string; code: string }>;
  onCreateProvince: (data: CreateProvinceDto) => Promise<Province>;
  onUpdateProvince: (id: string, data: UpdateProvinceDto) => Promise<Province>;
  onDeleteProvince: (id: string) => Promise<void>;
  onPageChange: (
    page: number,
    search?: string,
    country?: string,
    continent?: string,
    status?: string
  ) => Promise<void>;
}

const AdminProvincesTemplate: React.FC<AdminProvincesTemplateProps> = ({
  initialProvinces,
  totalCount,
  currentPage,
  totalPages,
  initialSearchTerm = '',
  initialCountry = '',
  initialContinent = '',
  initialStatus = '',
  countries,
  onCreateProvince,
  onUpdateProvince,
  onDeleteProvince,
  onPageChange,
}) => {
  const router = useRouter(); // State management - khởi tạo từ URL params
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [selectedCountry, setSelectedCountry] = useState(initialCountry);
  const [selectedContinent, setSelectedContinent] = useState(
    initialContinent || 'asia'
  ); // Mặc định chọn châu Á
  const [selectedStatus, setSelectedStatus] = useState(initialStatus);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedProvince, setSelectedProvince] = useState<Province | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false); // Debounced filter change handler với loading state
  const debouncedFiltersChange = useMemo(
    () =>
      debounce(
        (
          searchValue: string,
          country: string,
          continent: string,
          status: string
        ) => {
          setIsSearching(true);
          const params = new URLSearchParams();
          params.set('page', '1'); // Reset to page 1 when filters change
          if (searchValue) params.set('search', searchValue);

          // If continent is selected, we need to filter by countries in that continent
          // But still preserve individual country selection if both are set
          if (country) {
            params.set('country', country);
          } else if (continent) {
            // When only continent is selected, we'll store it in URL for UI state
            // but the actual filtering will be done by mapping to countries
            params.set('continent', continent);
          }

          if (status) params.set('status', status);

          router.push(`/admin/provinces?${params.toString()}`);
        },
        500
      ),
    [router]
  );
  // Effect để trigger debounced search khi filters change
  useEffect(() => {
    // Skip the initial render to avoid triggering on component mount
    // But allow the default Asia selection to work
    if (
      searchTerm === initialSearchTerm &&
      selectedCountry === initialCountry &&
      selectedContinent === (initialContinent || 'asia') &&
      selectedStatus === initialStatus
    ) {
      setIsSearching(false);
      return;
    }

    debouncedFiltersChange(
      searchTerm,
      selectedCountry,
      selectedContinent,
      selectedStatus
    );

    return () => {
      debouncedFiltersChange.cancel();
    };
  }, [
    searchTerm,
    selectedCountry,
    selectedContinent,
    selectedStatus,
    debouncedFiltersChange,
    initialSearchTerm,
    initialCountry,
    initialContinent,
    initialStatus,
  ]);

  // Reset searching state when page loads new data
  useEffect(() => {
    setIsSearching(false);
  }, [initialProvinces]);
  // Handle page change
  const handlePageChange = async (page: number) => {
    setIsLoading(true);
    try {
      await onPageChange(
        page,
        searchTerm,
        selectedCountry,
        selectedContinent,
        selectedStatus
      );
    } catch (error) {
      console.error('Error changing page:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle create province
  const handleCreateProvince = async (
    data: CreateProvinceDto | UpdateProvinceDto
  ) => {
    setIsLoading(true);
    try {
      await onCreateProvince(data as CreateProvinceDto);
      toast.success('Thêm tỉnh/thành phố thành công!');
      setIsCreateModalOpen(false);
      // Refresh current page
      await onPageChange(
        currentPage,
        searchTerm,
        selectedCountry,
        selectedContinent,
        selectedStatus
      );
    } catch (error) {
      console.error('Error creating province:', error);
      toast.error('Có lỗi xảy ra khi thêm tỉnh/thành phố');
    } finally {
      setIsLoading(false);
    }
  };
  const handleUpdateProvince = async (
    data: CreateProvinceDto | UpdateProvinceDto
  ) => {
    if (!selectedProvince) return;

    setIsLoading(true);

    // First step: Update the province
    let updateSuccessful = false;
    try {
      await onUpdateProvince(selectedProvince.id, data as UpdateProvinceDto);
      updateSuccessful = true;
      toast.success('Cập nhật tỉnh/thành phố thành công!');
      setIsEditModalOpen(false);
      setSelectedProvince(null);
    } catch (error) {
      console.error('Error updating province:', error);
      toast.error('Có lỗi xảy ra khi cập nhật tỉnh/thành phố');
      setIsLoading(false);
      return; // Exit early if update failed
    }

    // Second step: Only refresh the page if update was successful
    if (updateSuccessful) {
      try {
        await onPageChange(
          currentPage,
          searchTerm,
          selectedCountry,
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
  };

  // Handle delete province
  const handleDeleteProvince = async () => {
    if (!selectedProvince) return;

    setIsLoading(true);
    try {
      await onDeleteProvince(selectedProvince.id);
      toast.success('Xóa tỉnh/thành phố thành công!');
      setIsDeleteModalOpen(false);
      setSelectedProvince(null);
      // Refresh current page
      await onPageChange(
        currentPage,
        searchTerm,
        selectedCountry,
        selectedContinent,
        selectedStatus
      );
    } catch (error) {
      console.error('Error deleting province:', error);
      toast.error('Có lỗi xảy ra khi xóa tỉnh/thành phố');
    } finally {
      setIsLoading(false);
    }
  };

  // Modal handlers
  const openCreateModal = () => {
    setSelectedProvince(null);
    setIsCreateModalOpen(true);
  };

  const openEditModal = (province: Province) => {
    setSelectedProvince(province);
    setIsEditModalOpen(true);
  };

  const openDeleteModal = (province: Province) => {
    setSelectedProvince(province);
    setIsDeleteModalOpen(true);
  };

  const closeModals = () => {
    setIsCreateModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedProvince(null);
  };
  // Filter options
  const countryOptions = [
    { value: '', label: 'Tất cả quốc gia' },
    ...countries.map((country) => ({
      value: country.id,
      label: `${country.name} (${country.code})`,
    })),
  ];

  const continentOptions = [
    { value: '', label: 'Tất cả châu lục' },
    ...CONTINENTS.map((continent) => ({
      value: continent.value,
      label: continent.label,
    })),
  ];

  const statusOptions = [
    { value: '', label: 'Tất cả trạng thái' },
    { value: 'active', label: 'Hoạt động' },
    { value: 'inactive', label: 'Không hoạt động' },
  ];
  return (
    <>
      <AdminPageHeader
        title="Quản lý tỉnh/thành phố"
        subtitle={`Tổng cộng ${totalCount} tỉnh/thành phố`}
        primaryAction={{
          label: 'Thêm tỉnh/thành phố',
          onClick: openCreateModal,
        }}
      >
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mx-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Input
                placeholder="Tìm kiếm theo tên tỉnh/thành phố..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />{' '}
              {searchTerm && (
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              )}
            </div>

            <Select
              placeholder="Chọn châu lục"
              value={selectedContinent}
              onChange={(e) => {
                setSelectedContinent(e.target.value);
                // Reset country when continent changes
                if (e.target.value !== selectedContinent) {
                  setSelectedCountry('');
                }
              }}
              options={continentOptions}
              className="w-full"
              disabled={isSearching}
            />

            <Select
              placeholder="Chọn quốc gia"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              options={
                selectedContinent
                  ? [
                      { value: '', label: 'Tất cả quốc gia trong châu lục' },
                      ...countries
                        .filter((country) => {
                          const continentCountries = getCountriesByContinent(
                            selectedContinent as ContinentValue
                          );
                          return continentCountries.includes(country.name);
                        })
                        .map((country) => ({
                          value: country.id,
                          label: `${country.name} (${country.code})`,
                        })),
                    ]
                  : countryOptions
              }
              className="w-full"
              disabled={isSearching}
            />

            <Select
              placeholder="Chọn trạng thái"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              options={statusOptions}
              className="w-full"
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

        {/* Provinces Table */}
        <div className="px-6">
          <ProvincesTable
            provinces={initialProvinces}
            totalPages={totalPages}
            currentPage={currentPage}
            totalCount={totalCount}
            isLoading={isLoading}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
            onPageChange={handlePageChange}
          />
        </div>
      </AdminPageHeader>
      {/* Create Province Modal */}
      <ProvinceFormModal
        isOpen={isCreateModalOpen}
        onClose={closeModals}
        onSubmit={handleCreateProvince}
        isLoading={isLoading}
        countries={countries}
      />

      {/* Edit Province Modal */}
      <ProvinceFormModal
        isOpen={isEditModalOpen}
        onClose={closeModals}
        onSubmit={handleUpdateProvince}
        province={selectedProvince}
        isLoading={isLoading}
        countries={countries}
      />

      {/* Delete Province Modal */}
      <ProvinceDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={closeModals}
        onConfirm={handleDeleteProvince}
        province={selectedProvince}
        isLoading={isLoading}
      />
    </>
  );
};

export default AdminProvincesTemplate;
