import { useState, useEffect } from 'react';
import Modal from '@/components/atoms/Modal';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Select from '@/components/atoms/Select';
import Button from '@/components/atoms/Button';
import {
  Province,
  CreateProvinceDto,
  UpdateProvinceDto,
} from '@/types/provinceTemplate';
import { CONTINENTS, ContinentValue } from '@/constants/continents';
import {
  getContinentByCountry,
  getCountriesByContinent,
} from '@/utils/continentCountryMapping';

interface ProvinceFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateProvinceDto | UpdateProvinceDto) => Promise<void>;
  province?: Province | null;
  isLoading: boolean;
  countries: Array<{ id: string; name: string; code: string }>;
}

const ProvinceFormModal: React.FC<ProvinceFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  province,
  isLoading,
  countries,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    continent: '', // For UI filtering only, not saved
    description: '',
    status: 'active' as 'active' | 'inactive',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  useEffect(() => {
    if (isOpen) {
      if (province) {
        // Auto-detect continent based on country when editing
        const detectedContinent =
          getContinentByCountry(province.country.name) || '';

        setFormData({
          name: province.name,
          country: province.country.id,
          continent: detectedContinent,
          description: province.description || '',
          status: province.status,
        });
      } else {
        setFormData({
          name: '',
          country: '',
          continent: '',
          description: '',
          status: 'active',
        });
      }
      setErrors({});
    }
  }, [province, isOpen]);
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Tên tỉnh/thành phố là bắt buộc';
    }

    if (!formData.country) {
      newErrors.country = 'Quốc gia là bắt buộc';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }
    try {
      await onSubmit({
        name: formData.name.trim(),
        country: formData.country,
        description: formData.description.trim() || undefined,
        status: formData.status,
      });
      onClose();
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };
  const statusOptions = [
    { value: 'active', label: 'Hoạt động' },
    { value: 'inactive', label: 'Không hoạt động' },
  ];

  const continentOptions = [
    { value: '', label: 'Chọn châu lục...' },
    ...CONTINENTS.map((continent) => ({
      value: continent.value,
      label: continent.label,
    })),
  ];

  // Filter countries by selected continent
  const filteredCountries = formData.continent
    ? countries.filter((country) => {
        const continentCountries = getCountriesByContinent(
          formData.continent as ContinentValue
        );
        return continentCountries.includes(country.name);
      })
    : countries;

  const countryOptions = [
    { value: '', label: 'Chọn quốc gia...' },
    ...filteredCountries.map((country) => ({
      value: country.id,
      label: `${country.name} (${country.code})`,
    })),
  ];

  // Handle continent change - reset country when continent changes
  const handleContinentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newContinent = e.target.value;
    setFormData({
      ...formData,
      continent: newContinent,
      country: '', // Reset country when continent changes
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={province ? 'Sửa tỉnh/thành phố' : 'Thêm tỉnh/thành phố mới'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {' '}
        <Input
          label="Tên tỉnh/thành phố"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Nhập tên tỉnh/thành phố"
          error={errors.name}
          required
        />
        <Select
          label="Châu lục (để lọc quốc gia)"
          value={formData.continent}
          onChange={handleContinentChange}
          options={continentOptions}
          placeholder="Chọn châu lục để lọc quốc gia"
        />
        <Select
          label="Quốc gia"
          value={formData.country}
          onChange={(e) =>
            setFormData({ ...formData, country: e.target.value })
          }
          options={countryOptions}
          placeholder="Chọn quốc gia"
          error={errors.country}
          required
        />
        <TextArea
          label="Mô tả"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          placeholder="Nhập mô tả về tỉnh/thành phố (tùy chọn)"
          rows={3}
        />
        <Select
          label="Trạng thái"
          value={formData.status}
          onChange={(e) =>
            setFormData({
              ...formData,
              status: e.target.value as 'active' | 'inactive',
            })
          }
          options={statusOptions}
          required
        />
        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" onClick={onClose} variant="outline">
            Hủy
          </Button>
          <Button
            type="submit"
            disabled={isLoading}
            variant="primary"
            loading={isLoading}
          >
            {province ? 'Cập nhật' : 'Thêm mới'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default ProvinceFormModal;
