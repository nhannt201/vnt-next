'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import debounce from 'lodash/debounce';
import AirportsTable from './AirportsTable';
import AirportFormModal from './AirportFormModal';
import AirportDeleteModal from './AirportDeleteModal';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import {
  Airport,
  CreateAirportDto,
  UpdateAirportDto,
} from '@/types/airportTemplate';
import { CONTINENTS } from '@/constants/continents';
import { Search } from 'lucide-react';

interface AdminAirportsTemplateProps {
  initialAirports: Airport[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  initialSearchTerm?: string;
  initialCountry?: string;
  initialProvince?: string;
  initialContinent?: string;
  initialStatus?: string;
  countries: Array<{
    id: string;
    name: string;
    code: string;
    continent?: string;
  }>;
  provinces: Array<{ id: string; name: string; countryId: string }>;
  onCreateAirport: (data: CreateAirportDto) => Promise<Airport>;
  onUpdateAirport: (id: string, data: UpdateAirportDto) => Promise<Airport>;
  onDeleteAirport: (id: string) => Promise<void>;
  onPageChange: (
    page: number,
    search?: string,
    country?: string,
    province?: string,
    continent?: string,
    status?: string
  ) => Promise<void>;
}

const AdminAirportsTemplate: React.FC<AdminAirportsTemplateProps> = ({
  initialAirports,
  totalCount,
  currentPage,
  totalPages,
  initialSearchTerm = '',
  initialCountry = '',
  initialProvince = '',
  initialContinent = '',
  initialStatus = '',
  countries,
  provinces,
  onCreateAirport,
  onUpdateAirport,
  onDeleteAirport,
  onPageChange,
}) => {
  const router = useRouter();

  // State management
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [selectedCountry, setSelectedCountry] = useState(initialCountry);
  const [selectedProvince, setSelectedProvince] = useState(initialProvince);
  const [selectedContinent, setSelectedContinent] = useState(
    initialContinent || 'asia'
  );
  const [selectedStatus, setSelectedStatus] = useState(initialStatus);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedAirport, setSelectedAirport] = useState<Airport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Debounced filter change handler
  const debouncedFiltersChange = useMemo(
    () =>
      debounce(
        (
          searchValue: string,
          country: string,
          province: string,
          continent: string,
          status: string
        ) => {
          setIsSearching(true);
          const params = new URLSearchParams();
          params.set('page', '1');
          if (searchValue) params.set('search', searchValue);

          if (country) {
            params.set('country', country);
          } else if (continent) {
            params.set('continent', continent);
          }

          if (province) params.set('province', province);
          if (status) params.set('status', status);

          router.push(`/admin/airports?${params.toString()}`);
        },
        500
      ),
    [router]
  );

  // Effect to trigger debounced search when filters change
  useEffect(() => {
    if (
      searchTerm === initialSearchTerm &&
      selectedCountry === initialCountry &&
      selectedProvince === initialProvince &&
      selectedContinent === (initialContinent || 'asia') &&
      selectedStatus === initialStatus
    ) {
      setIsSearching(false);
      return;
    }

    debouncedFiltersChange(
      searchTerm,
      selectedCountry,
      selectedProvince,
      selectedContinent,
      selectedStatus
    );

    return () => {
      debouncedFiltersChange.cancel();
    };
  }, [
    searchTerm,
    selectedCountry,
    selectedProvince,
    selectedContinent,
    selectedStatus,
    debouncedFiltersChange,
    initialSearchTerm,
    initialCountry,
    initialProvince,
    initialContinent,
    initialStatus,
  ]);

  // Reset searching state when page loads new data
  useEffect(() => {
    setIsSearching(false);
  }, [initialAirports]);
  // Handle page change
  const handlePageChange = async (page: number) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', page.toString());
      if (searchTerm) params.set('search', searchTerm);
      if (selectedCountry) params.set('country', selectedCountry);
      if (selectedProvince) params.set('province', selectedProvince);
      if (selectedContinent) params.set('continent', selectedContinent);
      if (selectedStatus) params.set('status', selectedStatus);

      router.push(`/admin/airports?${params.toString()}`);
    } catch (error) {
      console.error('Error changing page:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle create airport
  const handleCreateAirport = async (
    data: CreateAirportDto | UpdateAirportDto
  ) => {
    setIsLoading(true);
    try {
      await onCreateAirport(data as CreateAirportDto);
      toast.success('Thêm sân bay thành công!');
      setIsCreateModalOpen(false);
      await onPageChange(
        currentPage,
        searchTerm,
        selectedCountry,
        selectedProvince,
        selectedContinent,
        selectedStatus
      );
    } catch (error) {
      console.error('Error creating airport:', error);
      toast.error('Có lỗi xảy ra khi thêm sân bay');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle update airport
  const handleUpdateAirport = async (
    data: CreateAirportDto | UpdateAirportDto
  ) => {
    if (!selectedAirport) return;

    setIsLoading(true);

    let updateSuccessful = false;
    try {
      await onUpdateAirport(selectedAirport.id, data as UpdateAirportDto);
      updateSuccessful = true;
      toast.success('Cập nhật sân bay thành công!');
      setIsEditModalOpen(false);
      setSelectedAirport(null);
    } catch (error) {
      console.error('Error updating airport:', error);
      toast.error('Có lỗi xảy ra khi cập nhật sân bay');
      setIsLoading(false);
      return;
    }

    if (updateSuccessful) {
      try {
        await onPageChange(
          currentPage,
          searchTerm,
          selectedCountry,
          selectedProvince,
          selectedContinent,
          selectedStatus
        );
      } catch (error) {
        console.error('Error refreshing page after update:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Handle delete airport
  const handleDeleteAirport = async () => {
    if (!selectedAirport) return;

    setIsLoading(true);
    try {
      await onDeleteAirport(selectedAirport.id);
      toast.success('Xóa sân bay thành công!');
      setIsDeleteModalOpen(false);
      setSelectedAirport(null);
      await onPageChange(
        currentPage,
        searchTerm,
        selectedCountry,
        selectedProvince,
        selectedContinent,
        selectedStatus
      );
    } catch (error) {
      console.error('Error deleting airport:', error);
      toast.error('Có lỗi xảy ra khi xóa sân bay');
    } finally {
      setIsLoading(false);
    }
  };

  // Modal handlers
  const openCreateModal = () => {
    setSelectedAirport(null);
    setIsCreateModalOpen(true);
  };

  const openEditModal = (airport: Airport) => {
    setSelectedAirport(airport);
    setIsEditModalOpen(true);
  };

  const openDeleteModal = (airport: Airport) => {
    setSelectedAirport(airport);
    setIsDeleteModalOpen(true);
  };

  const closeModals = () => {
    setIsCreateModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedAirport(null);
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

  // Filter provinces by selected country
  const filteredProvinces = selectedCountry
    ? provinces.filter((province) => province.countryId === selectedCountry)
    : provinces;

  const provinceOptions = [
    { value: '', label: 'Tất cả tỉnh/thành phố' },
    ...filteredProvinces.map((province) => ({
      value: province.id,
      label: province.name,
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
        title="Quản lý sân bay"
        subtitle={`Tổng cộng ${totalCount} sân bay`}
        primaryAction={{
          label: 'Thêm sân bay',
          onClick: openCreateModal,
        }}
      >
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mx-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative">
              <Input
                placeholder="Tìm kiếm theo tên hoặc mã sân bay..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
              {searchTerm && (
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              )}
            </div>{' '}
            <Select
              value={selectedContinent}
              onChange={(e) => {
                setSelectedContinent(e.target.value);
                if (e.target.value !== selectedContinent) {
                  setSelectedCountry('');
                  setSelectedProvince('');
                }
              }}
              options={continentOptions}
              className="w-full"
              disabled={isSearching}
            />{' '}
            <Select
              value={selectedCountry}
              onChange={(e) => {
                setSelectedCountry(e.target.value);
                setSelectedProvince(''); // Reset province when country changes
              }}
              options={
                selectedContinent
                  ? [
                      { value: '', label: 'Tất cả quốc gia' },
                      ...countries
                        .filter(
                          (country) => country.continent === selectedContinent
                        )
                        .map((country) => ({
                          value: country.id,
                          label: `${country.name} (${country.code})`,
                        })),
                    ]
                  : countryOptions
              }
              className="w-full"
              disabled={isSearching}
            />{' '}
            <Select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              options={provinceOptions}
              className="w-full"
              disabled={isSearching || !selectedCountry}
            />
            <Select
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
        {/* Airports Table */}{' '}
        <div className="px-6">
          <AirportsTable
            airports={initialAirports}
            totalPages={totalPages}
            currentPage={currentPage}
            totalCount={totalCount}
            isLoading={isLoading}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
            onPageChange={handlePageChange}
            countries={countries}
          />
        </div>
      </AdminPageHeader>{' '}
      {/* Create Airport Modal */}
      <AirportFormModal
        isOpen={isCreateModalOpen}
        onClose={closeModals}
        onSubmit={handleCreateAirport}
        isLoading={isLoading}
        countries={countries
          .filter((c) => c.continent)
          .map((c) => ({
            ...c,
            continent: c.continent!,
          }))}
        provinces={provinces}
      />
      {/* Edit Airport Modal */}
      <AirportFormModal
        isOpen={isEditModalOpen}
        onClose={closeModals}
        onSubmit={handleUpdateAirport}
        airport={selectedAirport}
        isLoading={isLoading}
        countries={countries
          .filter((c) => c.continent)
          .map((c) => ({
            ...c,
            continent: c.continent!,
          }))}
        provinces={provinces}
      />
      {/* Delete Airport Modal */}
      <AirportDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={closeModals}
        onConfirm={handleDeleteAirport}
        airport={selectedAirport}
        isLoading={isLoading}
      />
    </>
  );
};

export default AdminAirportsTemplate;
