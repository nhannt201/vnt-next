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
  Airline,
  CreateAirlineDto,
  UpdateAirlineDto,
  AirlineStatus,
} from '@/types/airlineTemplate';
import { ContinentEnum } from '@/types/airline';
import { MediaFile } from '@/types/media';
import { CONTINENTS, ContinentValue } from '@/constants/continents';
import { getCountriesByContinent } from '@/utils/countryHelpers';

interface AirlineFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateAirlineDto | UpdateAirlineDto) => Promise<void>;
  airline?: Airline | null;
  isLoading: boolean;
  countries: Array<{
    id: string;
    name: string;
    code: string;
    continent: string;
  }>;
}

const AirlineFormModal: React.FC<AirlineFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  airline,
  isLoading,
  countries,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    shortName: '',
    continent: '' as ContinentEnum | '',
    country: '',
    description: '',
    status: 'active' as AirlineStatus,
  });

  const [selectedLogo, setSelectedLogo] = useState<MediaFile | null>(null);
  const [selectedImages, setSelectedImages] = useState<MediaFile[]>([]);
  const [isLogoModalOpen, setIsLogoModalOpen] = useState(false);
  const [isImagesModalOpen, setIsImagesModalOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      if (airline) {
        setFormData({
          name: airline.name,
          shortName: airline.shortName,
          continent: airline.continent,
          country: airline.country.id,
          description: airline.description || '',
          status: airline.status,
        });
        setSelectedLogo(airline.logo || null);
        setSelectedImages(airline.images || []);
      } else {
        setFormData({
          name: '',
          shortName: '',
          continent: '',
          country: '',
          description: '',
          status: 'active',
        });
        setSelectedLogo(null);
        setSelectedImages([]);
      }
      setErrors({});
    }
  }, [airline, isOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Tên hãng bay là bắt buộc';
    }

    if (!formData.shortName.trim()) {
      newErrors.shortName = 'Tên viết tắt là bắt buộc';
    } else if (!/^[A-Z0-9]{2,10}$/.test(formData.shortName.trim())) {
      newErrors.shortName = 'Tên viết tắt phải có 2-10 ký tự chữ/số in hoa';
    }

    if (!formData.continent) {
      newErrors.continent = 'Châu lục là bắt buộc';
    }

    if (!formData.country) {
      newErrors.country = 'Quốc gia là bắt buộc';
    }

    if (selectedImages.length > 10) {
      newErrors.images = 'Tối đa 10 hình ảnh được phép';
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
        shortName: formData.shortName.trim().toUpperCase(),
        continent: formData.continent as ContinentEnum,
        country: formData.country,
        description: formData.description.trim() || undefined,
        status: formData.status,
        logo: selectedLogo?.id,
        images: selectedImages.map((img) => img.id),
      });
      onClose();
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const handleLogoSelect = (result: MediaSelectionResult) => {
    setSelectedLogo(result.file);
    setIsLogoModalOpen(false);
  };

  const handleImagesSelect = (result: MediaSelectionResult) => {
    if (selectedImages.length < 10) {
      setSelectedImages((prev) => [...prev, result.file]);
    }
    setIsImagesModalOpen(false);
  };

  const removeLogo = () => {
    setSelectedLogo(null);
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
          countries,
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
      continent: newContinent as ContinentEnum,
      country: '', // Reset country when continent changes
    });
  };

  return (
    <>
      {' '}
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={airline ? 'Sửa hãng bay' : 'Thêm hãng bay mới'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Tên hãng bay"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Nhập tên hãng bay"
            error={errors.name}
            required
          />

          <Input
            label="Tên viết tắt"
            value={formData.shortName}
            onChange={(e) =>
              setFormData({
                ...formData,
                shortName: e.target.value.toUpperCase(),
              })
            }
            placeholder="VD: VN, VJ, QH"
            error={errors.shortName}
            maxLength={10}
            required
          />

          <Select
            label="Châu lục"
            value={formData.continent}
            onChange={handleContinentChange}
            options={continentOptions}
            placeholder="Chọn châu lục"
            error={errors.continent}
            required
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
            disabled={!formData.continent}
            required
          />

          <TextArea
            label="Mô tả"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            placeholder="Nhập mô tả về hãng bay (tùy chọn)"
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

          {/* Logo Section */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Logo hãng bay
            </label>
            <div className="flex items-center space-x-4">
              {selectedLogo ? (
                <div className="relative">
                  <Image
                    src={selectedLogo.url}
                    alt={selectedLogo.alternativeText || selectedLogo.name}
                    width={80}
                    height={80}
                    className="w-20 h-20 object-cover rounded border"
                  />
                  <button
                    type="button"
                    onClick={removeLogo}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600"
                  >
                    <X size={12} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsLogoModalOpen(true)}
                  className="w-20 h-20 border-2 border-dashed border-gray-300 rounded flex items-center justify-center hover:border-gray-400 transition-colors"
                >
                  <ImageIcon size={20} className="text-gray-400" />
                </button>
              )}
              {selectedLogo && (
                <Button
                  type="button"
                  onClick={() => setIsLogoModalOpen(true)}
                  variant="outline"
                  size="sm"
                >
                  Thay đổi logo
                </Button>
              )}
            </div>
          </div>

          {/* Images Section */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Hình ảnh khác (tối đa 10)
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
              {selectedImages.length < 10 && (
                <button
                  type="button"
                  onClick={() => setIsImagesModalOpen(true)}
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
              {airline ? 'Cập nhật' : 'Thêm mới'}
            </Button>
          </div>
        </form>
      </Modal>
      {/* Logo Selection Modal */}
      <MediaSelectionModal
        isOpen={isLogoModalOpen}
        onClose={() => setIsLogoModalOpen(false)}
        onSelect={handleLogoSelect}
        title="Chọn logo cho hãng bay"
        multiple={false}
        mode="selection"
        allowSizeSelection={false}
        mediaType="image"
      />
      {/* Images Selection Modal */}
      <MediaSelectionModal
        isOpen={isImagesModalOpen}
        onClose={() => setIsImagesModalOpen(false)}
        onSelect={handleImagesSelect}
        title="Chọn hình ảnh cho hãng bay"
        multiple={false}
        mode="selection"
        allowSizeSelection={false}
        mediaType="image"
      />
    </>
  );
};

export default AirlineFormModal;
