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
  Airport,
  CreateAirportDto,
  UpdateAirportDto,
} from '@/types/airportTemplate';
import { MediaFile } from '@/types/media';
import { CONTINENTS } from '@/constants/continents';
import { getContinentByCountry } from '@/utils/countryHelpers';

interface AirportFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateAirportDto | UpdateAirportDto) => Promise<void>;
  airport?: Airport | null;
  isLoading: boolean;
  countries: Array<{
    id: string;
    name: string;
    code: string;
    continent: string;
  }>;
  provinces: Array<{ id: string; name: string; countryId: string }>;
}

const AirportFormModal: React.FC<AirportFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  airport,
  isLoading,
  countries,
  provinces,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    country: '',
    province: '',
    continent: '',
    description: '',
    status: 'active' as 'active' | 'inactive',
  });

  const [selectedImages, setSelectedImages] = useState<MediaFile[]>([]);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  useEffect(() => {
    if (isOpen) {
      if (airport) {
        // Tìm country trong danh sách countries để lấy thông tin continent
        const selectedCountry = countries.find(
          (c) => c.id === airport.country.id
        );
        const detectedContinent =
          selectedCountry?.continent ||
          getContinentByCountry(countries, airport.country.name) ||
          'asia';

        setFormData({
          name: airport.name,
          code: airport.code,
          country: airport.country.id,
          province: airport.province.id,
          continent: detectedContinent,
          description: airport.description || '',
          status: airport.status,
        });
        setSelectedImages(airport.images || []);

        // Log để debug
        console.log('Mở form sửa sân bay:', {
          airportName: airport.name,
          countryId: airport.country.id,
          countryName: airport.country.name,
          provinceId: airport.province.id,
          continent: detectedContinent,
          selectedCountry,
        });
      } else {
        setFormData({
          name: '',
          code: '',
          country: '',
          province: '',
          continent: 'asia', // Mặc định chọn châu Á
          description: '',
          status: 'active',
        });
        setSelectedImages([]);
      }
      setErrors({});
    }
  }, [airport, isOpen, countries]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Tên sân bay là bắt buộc';
    }

    if (!formData.code.trim()) {
      newErrors.code = 'Mã sân bay là bắt buộc';
    } else if (!/^[A-Z]{3,4}$/.test(formData.code.trim())) {
      newErrors.code = 'Mã sân bay phải có 3-4 ký tự chữ in hoa';
    }

    if (!formData.country) {
      newErrors.country = 'Quốc gia là bắt buộc';
    }

    if (!formData.province) {
      newErrors.province = 'Tỉnh/thành phố là bắt buộc';
    }

    if (selectedImages.length > 5) {
      newErrors.images = 'Tối đa 5 hình ảnh được phép';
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
        code: formData.code.trim().toUpperCase(),
        country: formData.country,
        province: formData.province,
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
    if (selectedImages.length < 5) {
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
  ]; // Filter countries by selected continent
  const filteredCountries = formData.continent
    ? countries.filter((country) => {
        // Nếu đây là quốc gia hiện tại được chọn, luôn hiển thị nó
        if (formData.country && country.id === formData.country) {
          return true;
        }

        // Lọc theo châu lục
        return country.continent === formData.continent;
      })
    : countries;

  const countryOptions = [
    { value: '', label: 'Chọn quốc gia...' },
    ...filteredCountries.map((country) => ({
      value: country.id,
      label: `${country.name} (${country.code})`,
    })),
  ];

  // Filter provinces by selected country
  const filteredProvinces = formData.country
    ? provinces.filter((province) => province.countryId === formData.country)
    : [];

  const provinceOptions = [
    { value: '', label: 'Chọn tỉnh/thành phố...' },
    ...filteredProvinces.map((province) => ({
      value: province.id,
      label: province.name,
    })),
  ];
  // Handle continent change - reset country and province when continent changes
  const handleContinentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newContinent = e.target.value;

    // Kiểm tra xem quốc gia hiện tại có thuộc châu lục mới không
    let shouldResetCountry = true;
    if (formData.country) {
      const currentCountry = countries.find((c) => c.id === formData.country);
      if (currentCountry && currentCountry.continent === newContinent) {
        shouldResetCountry = false;
      }
    }

    setFormData({
      ...formData,
      continent: newContinent,
      country: shouldResetCountry ? '' : formData.country,
      province: shouldResetCountry ? '' : formData.province,
    });
  };

  // Handle country change - reset province when country changes
  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCountry = e.target.value;
    setFormData({
      ...formData,
      country: newCountry,
      province: '',
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={airport ? 'Sửa sân bay' : 'Thêm sân bay mới'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Tên sân bay"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Nhập tên sân bay"
          error={errors.name}
          required
        />

        <Input
          label="Mã sân bay (IATA)"
          value={formData.code}
          onChange={(e) =>
            setFormData({ ...formData, code: e.target.value.toUpperCase() })
          }
          placeholder="VD: SGN, HAN, DAD"
          error={errors.code}
          maxLength={4}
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
          onChange={handleCountryChange}
          options={countryOptions}
          error={errors.country}
          required
        />

        <Select
          label="Tỉnh/Thành phố"
          value={formData.province}
          onChange={(e) =>
            setFormData({ ...formData, province: e.target.value })
          }
          options={provinceOptions}
          placeholder="Chọn tỉnh/thành phố"
          error={errors.province}
          disabled={!formData.country}
          required
        />

        <TextArea
          label="Mô tả"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          placeholder="Nhập mô tả về sân bay (tùy chọn)"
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
            Hình ảnh (tối đa 5)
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
            {selectedImages.length < 5 && (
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
            {airport ? 'Cập nhật' : 'Thêm mới'}
          </Button>
        </div>
      </form>

      <MediaSelectionModal
        isOpen={isMediaModalOpen}
        onClose={() => setIsMediaModalOpen(false)}
        onSelect={handleMediaSelect}
        title="Chọn hình ảnh cho sân bay"
        multiple={false}
        mode="selection"
        allowSizeSelection={false}
        mediaType="image"
      />
    </Modal>
  );
};

export default AirportFormModal;
