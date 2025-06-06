'use client';

import { useState, useEffect, useMemo } from 'react';
import { toast } from 'react-hot-toast';
import AdminBaseTemplate from '../AdminBaseTemplate';
import CountriesTable from './CountriesTable';
import CountryFormModal from './CountryFormModal';
import CountryDeleteModal from './CountryDeleteModal';
import Input from '@/components/atoms/Input';
import Select from '@/components/atoms/Select';
import {
  Country,
  CreateCountryDto,
  UpdateCountryDto,
} from '@/types/countryTemplate';
import { CONTINENTS } from '@/constants/continents';
import AdminPageHeader from '@/components/molecules/AdminPageHeader';

interface AdminCountriesTemplateProps {
  initialCountries: Country[];
  onCreateCountry: (data: CreateCountryDto) => Promise<Country>;
  onUpdateCountry: (id: string, data: UpdateCountryDto) => Promise<Country>;
  onDeleteCountry: (id: string) => Promise<void>;
}

const AdminCountriesTemplate: React.FC<AdminCountriesTemplateProps> = ({
  initialCountries,
  onCreateCountry,
  onUpdateCountry,
  onDeleteCountry,
}) => {
  // State management
  const [countries, setCountries] = useState<Country[]>(initialCountries);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContinent, setSelectedContinent] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Update countries when initialCountries prop changes
  useEffect(() => {
    setCountries(initialCountries);
  }, [initialCountries]);

  // Filtered and searched countries
  const filteredCountries = useMemo(() => {
    return countries.filter((country) => {
      const matchesSearch =
        country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        country.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesContinent =
        !selectedContinent || country.continent === selectedContinent;
      const matchesStatus =
        !selectedStatus || country.status === selectedStatus;

      return matchesSearch && matchesContinent && matchesStatus;
    });
  }, [countries, searchTerm, selectedContinent, selectedStatus]);
  // Handle create country
  const handleCreateCountry = async (
    data: CreateCountryDto | UpdateCountryDto
  ) => {
    setIsLoading(true);
    try {
      const newCountry = await onCreateCountry(data as CreateCountryDto);
      setCountries((prev) => [...prev, newCountry]);
      toast.success('Thêm quốc gia thành công!');
      setIsCreateModalOpen(false);
    } catch (error) {
      console.error('Error creating country:', error);
      toast.error('Có lỗi xảy ra khi thêm quốc gia');
    } finally {
      setIsLoading(false);
    }
  };
  // Handle update country
  const handleUpdateCountry = async (
    data: CreateCountryDto | UpdateCountryDto
  ) => {
    if (!selectedCountry) return;

    setIsLoading(true);
    try {
      const updatedCountry = await onUpdateCountry(
        selectedCountry.id,
        data as UpdateCountryDto
      );
      setCountries((prev) =>
        prev.map((country) =>
          country.id === selectedCountry.id ? updatedCountry : country
        )
      );
      toast.success('Cập nhật quốc gia thành công!');
      setIsEditModalOpen(false);
      setSelectedCountry(null);
    } catch (error) {
      console.error('Error updating country:', error);
      toast.error('Có lỗi xảy ra khi cập nhật quốc gia');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle delete country
  const handleDeleteCountry = async () => {
    if (!selectedCountry) return;

    setIsLoading(true);
    try {
      await onDeleteCountry(selectedCountry.id);
      setCountries((prev) =>
        prev.filter((country) => country.id !== selectedCountry.id)
      );
      toast.success('Xóa quốc gia thành công!');
      setIsDeleteModalOpen(false);
      setSelectedCountry(null);
    } catch (error) {
      console.error('Error deleting country:', error);
      toast.error('Có lỗi xảy ra khi xóa quốc gia');
    } finally {
      setIsLoading(false);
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
    <AdminBaseTemplate title="Quản lý quốc gia">
      <AdminPageHeader
        title="Quản lý quốc gia"
        subtitle={`Tổng cộng ${filteredCountries.length} quốc gia`}
        primaryAction={{
          label: 'Thêm quốc gia',
          onClick: openCreateModal,
        }}
      >
        {/* Search and Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            placeholder="Tìm kiếm theo tên hoặc mã quốc gia..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />

          <Select
            value={selectedContinent}
            onChange={(e) => setSelectedContinent(e.target.value)}
            options={continentOptions}
            placeholder="Lọc theo châu lục"
          />

          <Select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            options={statusOptions}
            placeholder="Lọc theo trạng thái"
          />
        </div>
      </AdminPageHeader>

      {/* Countries Table */}
      <CountriesTable
        countries={filteredCountries}
        isLoading={false}
        onEdit={openEditModal}
        onDelete={openDeleteModal}
      />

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
    </AdminBaseTemplate>
  );
};

export default AdminCountriesTemplate;
