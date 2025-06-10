'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import debounce from 'lodash/debounce';
import AirlinesTable from './AirlinesTable';
import AirlineFormModal from './AirlineFormModal';
import AirlineDeleteModal from './AirlineDeleteModal';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';
import {
  Airline,
  AirlineTableData,
  CreateAirlineDto,
  UpdateAirlineDto,
} from '@/types/airlineTemplate';
import { CONTINENTS } from '@/constants/continents';
import { Search } from 'lucide-react';

interface AdminAirlinesTemplateProps {
  initialAirlines: Airline[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  initialSearchTerm?: string;
  initialContinent?: string;
  initialCountry?: string;
  initialStatus?: string;
  countries: Array<{
    id: string;
    name: string;
    code: string;
    continent?: string;
  }>;
  onCreateAirline: (data: CreateAirlineDto) => Promise<Airline>;
  onUpdateAirline: (id: string, data: UpdateAirlineDto) => Promise<Airline>;
  onDeleteAirline: (id: string) => Promise<void>;
  onPageChange: (
    page: number,
    search?: string,
    continent?: string,
    country?: string,
    status?: string
  ) => Promise<void>;
}

const AdminAirlinesTemplate: React.FC<AdminAirlinesTemplateProps> = ({
  initialAirlines,
  totalCount,
  currentPage,
  totalPages,
  initialSearchTerm = '',
  initialContinent = '',
  initialCountry = '',
  initialStatus = '',
  countries,
  onCreateAirline,
  onUpdateAirline,
  onDeleteAirline,
  onPageChange,
}) => {
  const router = useRouter();

  // State management
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [selectedContinent, setSelectedContinent] = useState(initialContinent);
  const [selectedCountry, setSelectedCountry] = useState(initialCountry);
  const [selectedStatus, setSelectedStatus] = useState(initialStatus);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedAirline, setSelectedAirline] = useState<Airline | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Debounced filter change handler
  const debouncedFiltersChange = useMemo(
    () =>
      debounce(
        (
          searchValue: string,
          continent: string,
          country: string,
          status: string
        ) => {
          setIsSearching(true);
          const params = new URLSearchParams();
          params.set('page', '1');
          if (searchValue) params.set('search', searchValue);
          if (continent) params.set('continent', continent);
          if (country) params.set('country', country);
          if (status) params.set('status', status);

          router.push(`/admin/airlines?${params.toString()}`);
        },
        500
      ),
    [router]
  );

  // Effect to trigger debounced search when filters change
  useEffect(() => {
    if (
      searchTerm === initialSearchTerm &&
      selectedContinent === initialContinent &&
      selectedCountry === initialCountry &&
      selectedStatus === initialStatus
    ) {
      setIsSearching(false);
      return;
    }

    debouncedFiltersChange(
      searchTerm,
      selectedContinent,
      selectedCountry,
      selectedStatus
    );

    return () => {
      debouncedFiltersChange.cancel();
    };
  }, [
    searchTerm,
    selectedContinent,
    selectedCountry,
    selectedStatus,
    debouncedFiltersChange,
    initialSearchTerm,
    initialContinent,
    initialCountry,
    initialStatus,
  ]);

  // Reset searching state when page loads new data
  useEffect(() => {
    setIsSearching(false);
  }, [initialAirlines]);
  // Handle page change
  const handlePageChange = async (page: number) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', page.toString());
      if (searchTerm) params.set('search', searchTerm);
      if (selectedContinent) params.set('continent', selectedContinent);
      if (selectedCountry) params.set('country', selectedCountry);
      if (selectedStatus) params.set('status', selectedStatus);

      router.push(`/admin/airlines?${params.toString()}`);
    } catch (error) {
      console.error('Error changing page:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle create airline
  const handleCreateAirline = async (
    data: CreateAirlineDto | UpdateAirlineDto
  ) => {
    setIsLoading(true);
    try {
      await onCreateAirline(data as CreateAirlineDto);
      toast.success('Thêm hãng bay thành công!');
      setIsCreateModalOpen(false);
      await onPageChange(
        currentPage,
        searchTerm,
        selectedContinent,
        selectedCountry,
        selectedStatus
      );
    } catch (error) {
      console.error('Error creating airline:', error);
      toast.error('Có lỗi xảy ra khi thêm hãng bay');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle update airline
  const handleUpdateAirline = async (
    data: CreateAirlineDto | UpdateAirlineDto
  ) => {
    if (!selectedAirline) return;

    setIsLoading(true);

    let updateSuccessful = false;
    try {
      await onUpdateAirline(selectedAirline.id, data as UpdateAirlineDto);
      updateSuccessful = true;
      toast.success('Cập nhật hãng bay thành công!');
      setIsEditModalOpen(false);
      setSelectedAirline(null);
    } catch (error) {
      console.error('Error updating airline:', error);
      toast.error('Có lỗi xảy ra khi cập nhật hãng bay');
      setIsLoading(false);
      return;
    }

    if (updateSuccessful) {
      try {
        await onPageChange(
          currentPage,
          searchTerm,
          selectedContinent,
          selectedCountry,
          selectedStatus
        );
      } catch (error) {
        console.error('Error refreshing page after update:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Handle delete airline
  const handleDeleteAirline = async () => {
    if (!selectedAirline) return;

    setIsLoading(true);
    try {
      await onDeleteAirline(selectedAirline.id);
      toast.success('Xóa hãng bay thành công!');
      setIsDeleteModalOpen(false);
      setSelectedAirline(null);
      await onPageChange(
        currentPage,
        searchTerm,
        selectedContinent,
        selectedCountry,
        selectedStatus
      );
    } catch (error) {
      console.error('Error deleting airline:', error);
      toast.error('Có lỗi xảy ra khi xóa hãng bay');
    } finally {
      setIsLoading(false);
    }
  };

  // Modal handlers
  const openCreateModal = () => {
    setSelectedAirline(null);
    setIsCreateModalOpen(true);
  };

  const openEditModal = (airline: Airline) => {
    setSelectedAirline(airline);
    setIsEditModalOpen(true);
  };

  const openDeleteModal = (airline: Airline) => {
    setSelectedAirline(airline);
    setIsDeleteModalOpen(true);
  };

  const closeModals = () => {
    setIsCreateModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedAirline(null);
  };

  // Filter options
  const continentOptions = [
    { value: '', label: 'Tất cả châu lục' },
    ...CONTINENTS.map((continent) => ({
      value: continent.value,
      label: continent.label,
    })),
  ]; // Filter countries by selected continent
  const filteredCountries = selectedContinent
    ? countries.filter((country) => country.continent === selectedContinent)
    : countries;

  const countryOptions = [
    { value: '', label: 'Tất cả quốc gia' },
    ...filteredCountries.map((country) => ({
      value: country.id,
      label: `${country.name} (${country.code})`,
    })),
  ];
  const statusOptions = [
    { value: '', label: 'Tất cả trạng thái' },
    { value: 'active', label: 'Hoạt động' },
    { value: 'inactive', label: 'Không hoạt động' },
  ];
  // Convert airlines data for table display
  const convertAirlinesForTable = (airlines: Airline[]): AirlineTableData[] => {
    return airlines.map((airline) => ({
      id: airline.id, // Keep as string instead of converting to number
      name: airline.name,
      shortName: airline.shortName,
      continent: airline.continent,
      countryName: airline.country.name,
      description: airline.description,
      status: airline.status,
      logo: airline.logo?.url,
      updatedAt: airline.updatedAt,
    }));
  };

  const tableData = convertAirlinesForTable(initialAirlines);

  return (
    <>
      <AdminPageHeader
        title="Quản lý hãng bay"
        subtitle={`Tổng cộng ${totalCount} hãng bay`}
        primaryAction={{
          label: 'Thêm hãng bay',
          onClick: openCreateModal,
        }}
      >
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mx-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Input
                placeholder="Tìm kiếm theo tên hoặc tên viết tắt..."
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
                }
              }}
              options={continentOptions}
              className="w-full"
              disabled={isSearching}
            />
            <Select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              options={countryOptions}
              className="w-full"
              disabled={isSearching}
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
        </div>{' '}
        {/* Airlines Table */}{' '}
        <div className="px-6">
          <AirlinesTable
            airlines={tableData}
            totalPages={totalPages}
            currentPage={currentPage}
            totalCount={totalCount}
            isLoading={isLoading}
            onPageChange={handlePageChange}
            onEdit={(tableRow: AirlineTableData) => {
              const airline = initialAirlines.find((a) => a.id === tableRow.id);
              if (airline) {
                openEditModal(airline);
              }
            }}
            onDelete={(tableRow: AirlineTableData) => {
              const airline = initialAirlines.find((a) => a.id === tableRow.id);
              if (airline) {
                openDeleteModal(airline);
              }
            }}
          />
        </div>
      </AdminPageHeader>

      {/* Create Airline Modal */}
      <AirlineFormModal
        isOpen={isCreateModalOpen}
        onClose={closeModals}
        onSubmit={handleCreateAirline}
        isLoading={isLoading}
        countries={countries}
      />

      {/* Edit Airline Modal */}
      <AirlineFormModal
        isOpen={isEditModalOpen}
        onClose={closeModals}
        onSubmit={handleUpdateAirline}
        airline={selectedAirline}
        isLoading={isLoading}
        countries={countries}
      />

      {/* Delete Airline Modal */}
      <AirlineDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={closeModals}
        onConfirm={handleDeleteAirline}
        airline={selectedAirline}
        isLoading={isLoading}
      />
    </>
  );
};

export default AdminAirlinesTemplate;
