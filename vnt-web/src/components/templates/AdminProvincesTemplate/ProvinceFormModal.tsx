import { useState, useEffect } from 'react';
import Image from 'next/image';
import Modal from '@/components/atoms/Modal';
import Input from '@/components/atoms/Input';
import TextArea from '@/components/atoms/TextArea';
import Select from '@/components/atoms/Select';
import Button from '@/components/atoms/Button';
import MediaSelectionModal, {
  MediaSelectionResult,
} from '@/components/organisms/MediaSelectionModal';
import { Image as ImageIcon, X } from 'lucide-react';
import {
  Province,
  CreateProvinceDto,
  UpdateProvinceDto,
} from '@/types/provinceTemplate';
import { MediaFile } from '@/types/media';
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

  const [selectedImages, setSelectedImages] = useState<MediaFile[]>([]);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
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
        setSelectedImages(province.images || []);
      } else {
        setFormData({
          name: '',
          country: '',
          continent: '',
          description: '',
          status: 'active',
        });
        setSelectedImages([]);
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

    if (selectedImages.length > 3) {
      newErrors.images = 'Tối đa 3 hình ảnh được phép';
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
        images: selectedImages.map((img) => img.id),
      });
      onClose();
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const handleMediaSelect = (result: MediaSelectionResult) => {
    if (selectedImages.length < 3) {
      setSelectedImages((prev) => [...prev, result.file]);
    }
    setIsMediaModalOpen(false);
  };

  const removeImage = (imageId: number) => {
    setSelectedImages((prev) => prev.filter((img) => img.id !== imageId));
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
        {/* Images Section */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Hình ảnh (tối đa 3)
          </label>
          <div className="flex flex-wrap gap-2">
            {selectedImages.map((image) => (
              <div key={image.id} className="relative">
                <Image
                  src={image.url}
                  alt={image.alternativeText || image.name}
                  width={80}
                  height={80}
                  className="w-20 h-20 object-cover rounded border"
                />
                <button
                  type="button"
                  onClick={() => removeImage(image.id)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
            {selectedImages.length < 3 && (
              <button
                type="button"
                onClick={() => setIsMediaModalOpen(true)}
                className="w-20 h-20 border-2 border-dashed border-gray-300 rounded flex items-center justify-center hover:border-gray-400 transition-colors"
              >
                <ImageIcon size={20} className="text-gray-400" />
              </button>
            )}
          </div>
          {errors.images && (
            <p className="text-sm text-red-600">{errors.images}</p>
          )}
        </div>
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
          </Button>{' '}
        </div>
      </form>{' '}
      <MediaSelectionModal
        isOpen={isMediaModalOpen}
        onClose={() => setIsMediaModalOpen(false)}
        onSelect={handleMediaSelect}
        title="Chọn hình ảnh cho tỉnh/thành phố"
        multiple={false}
        mode="selection"
        allowSizeSelection={false}
        mediaType="image"
      />
    </Modal>
  );
};

export default ProvinceFormModal;
